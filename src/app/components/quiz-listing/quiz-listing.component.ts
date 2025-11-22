import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Question {
  q: string;  // question
  a: number;  // answer
}

interface QuizData {
  class: number;
  count: number;
  difficulty: string;
  questions: Question[];
}

interface QuizResult {
  rollNumber: string;
  score: number;
  totalQuestions: number;
  timeElapsed: number;
  completedAt: string;
  answers: number[];
}

interface EvaluationRequest {
  time: number;
  questions: {
    q: string;
    a: number;
    Correct: boolean;
  }[];
}

interface EvaluationResult {
  accuracy_percent: number;
  correct_answers: number;
  grade: string;
  questions_per_minute: number;
  suggestion: string;
  total_questions: number;
  weak_areas: { [key: string]: number };
  weakest_topic: string;
}

@Component({
  selector: 'app-quiz-listing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quiz-listing.component.html',
  styleUrl: './quiz-listing.component.scss'
})
export class QuizListingComponent implements OnInit, OnDestroy {
  // Quiz state
  rollNumber: string = '';
  quizStarted: boolean = false;
  quizCompleted: boolean = false;
  currentQuestionIndex: number = 0;
  userAnswers: (number | null)[] = [];
  currentAnswer: number | null = null;

  // Timer
  startTime: number = 0;
  timeElapsed: number = 0;
  timerInterval: any;

  // Results
  score: number = 0;
  previousResult: QuizResult | null = null;

  // Loading state
  isLoading: boolean = false;
  loadError: string = '';

  // Evaluation
  evaluationResult: EvaluationResult | null = null;
  isEvaluating: boolean = false;
  evaluationError: string = '';

  // Quiz data - will be fetched from API
  quizData: QuizData = {
    class: 5,
    count: 10,
    difficulty: "easy",
    questions: []
  };

  // API endpoint
  private apiUrl = 'http://172.25.88.71:8000/getQuestion';

  get questions(): Question[] {
    return this.quizData.questions;
  }

  constructor(
    private location: Location,
    private http: HttpClient
  ) { }


  ngOnInit() {
    // Load current user data from localStorage
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const userData = JSON.parse(currentUser);
      this.rollNumber = userData.rollNumber || '';
      const userClass = userData.className || 'Class 5';

      // Extract class number from className (e.g., "Class 5" -> 5)
      const classNum = parseInt(userClass.replace('Class ', '')) || 5;
      this.quizData.class = classNum;

      // Auto-start quiz if we have a roll number
      if (this.rollNumber) {
        // Check if user has previous quiz result
        const savedResult = localStorage.getItem(`quiz_${this.rollNumber}`);
        if (savedResult) {
          this.previousResult = JSON.parse(savedResult);
        }

        // Fetch questions from API then start quiz
        this.fetchQuestions();
      }
    }
  }

  ngOnDestroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  fetchQuestions() {
    this.isLoading = true;
    this.loadError = '';

    const params = {
      class: this.quizData.class,
      difficulty: this.quizData.difficulty,
      count: this.quizData.count
    };

    this.http.post<QuizData>(this.apiUrl, params).subscribe({
      next: (response) => {
        if (response && response.questions && response.questions.length > 0) {
          this.quizData.questions = response.questions;
          this.userAnswers = new Array(this.questions.length).fill(null);

          // Start quiz automatically
          this.quizStarted = true;
          this.startTime = Date.now();
          this.startTimer();
        } else {
          this.loadError = 'No questions received from server';
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching questions:', error);
        this.loadError = 'Failed to load quiz questions. Please try again.';
        this.isLoading = false;
      }
    });
  }


  startQuiz() {
    if (!this.rollNumber.trim()) {
      alert('Please enter your roll number');
      return;
    }

    // Check if user has previous result
    const savedResult = localStorage.getItem(`quiz_${this.rollNumber}`);
    if (savedResult) {
      this.previousResult = JSON.parse(savedResult);
      if (this.previousResult) {
        const retry = confirm(`You have already completed this quiz with a score of ${this.previousResult.score}/${this.previousResult.totalQuestions}. Do you want to retry?`);
        if (!retry) {
          return;
        }
      }
    }

    this.quizStarted = true;
    this.startTime = Date.now();
    this.startTimer();
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
    }, 1000);
  }

  get currentQuestion(): Question {
    return this.questions[this.currentQuestionIndex];
  }

  nextQuestion() {
    // Save current answer
    if (this.currentAnswer !== null) {
      this.userAnswers[this.currentQuestionIndex] = this.currentAnswer;
    }

    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.currentAnswer = this.userAnswers[this.currentQuestionIndex];
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      // Save current answer
      if (this.currentAnswer !== null) {
        this.userAnswers[this.currentQuestionIndex] = this.currentAnswer;
      }
      this.currentQuestionIndex--;
      this.currentAnswer = this.userAnswers[this.currentQuestionIndex];
    }
  }

  // Keypad methods
  addDigit(digit: string) {
    const currentValue = this.currentAnswer?.toString() || '';
    const newValue = currentValue + digit;
    this.currentAnswer = parseInt(newValue);
  }

  deleteDigit() {
    if (this.currentAnswer !== null) {
      const currentValue = this.currentAnswer.toString();
      if (currentValue.length > 1) {
        this.currentAnswer = parseInt(currentValue.slice(0, -1));
      } else {
        this.currentAnswer = null;
      }
    }
  }

  clearAnswer() {
    this.currentAnswer = null;
  }

  submitQuiz() {
    // Save last answer
    if (this.currentAnswer !== null) {
      this.userAnswers[this.currentQuestionIndex] = this.currentAnswer;
    }

    // Check if all questions are answered
    const unanswered = this.userAnswers.filter(a => a === null).length;
    if (unanswered > 0) {
      const proceed = confirm(`You have ${unanswered} unanswered question(s). Do you want to submit anyway?`);
      if (!proceed) return;
    }

    // Stop timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    // Calculate score locally (legacy support)
    this.score = this.userAnswers.reduce((acc: number, answer, index) => {
      return acc + (answer === this.questions[index].a ? 1 : 0);
    }, 0) as number;

    // Prepare evaluation payload
    const evaluationPayload: EvaluationRequest = {
      time: this.timeElapsed,
      questions: this.questions.map((q, index) => ({
        q: q.q,
        a: this.userAnswers[index] ?? 0,
        Correct: this.userAnswers[index] === q.a
      }))
    };

    // Call Evaluation API
    this.isEvaluating = true;
    this.evaluationError = '';

    this.http.post<EvaluationResult>('http://172.25.88.71:8000/evaluateResult', evaluationPayload)
      .subscribe({
        next: (result) => {
          this.evaluationResult = result;
          this.quizCompleted = true;
          this.isEvaluating = false;

          // Save result to localStorage (enhanced with API result)
          const localResult: QuizResult = {
            rollNumber: this.rollNumber,
            score: result.correct_answers,
            totalQuestions: result.total_questions,
            timeElapsed: this.timeElapsed,
            completedAt: new Date().toISOString(),
            answers: this.userAnswers.map(a => a ?? 0)
          };
          localStorage.setItem(`quiz_${this.rollNumber}`, JSON.stringify(localResult));
        },
        error: (err) => {
          console.error('Evaluation failed:', err);
          this.evaluationError = 'Failed to evaluate quiz results. Showing local score.';
          this.isEvaluating = false;
          this.quizCompleted = true; // Fallback to show local results

          // Fallback save
          const localResult: QuizResult = {
            rollNumber: this.rollNumber,
            score: this.score,
            totalQuestions: this.questions.length,
            timeElapsed: this.timeElapsed,
            completedAt: new Date().toISOString(),
            answers: this.userAnswers.map(a => a ?? 0)
          };
          localStorage.setItem(`quiz_${this.rollNumber}`, JSON.stringify(localResult));
        }
      });
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  retakeQuiz() {
    this.quizStarted = false;
    this.quizCompleted = false;
    this.currentQuestionIndex = 0;
    this.userAnswers = new Array(this.questions.length).fill(null);
    this.currentAnswer = null;
    this.score = 0;
    this.timeElapsed = 0;
  }

  goBack() {
    this.location.back();
  }
}
