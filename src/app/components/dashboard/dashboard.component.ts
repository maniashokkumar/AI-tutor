import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { InitialAssementComponent } from '../initial-assement/initial-assement.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, InitialAssementComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  showAssessmentPopup = true; // Default to true for mandatory assessment

  onAssessmentStart(subject: string) {
    this.showAssessmentPopup = false;
    console.log('Assessment started for:', subject);

    // Navigate to quiz page if math is selected
    if (subject === 'math') {
      this.router.navigate(['/quiz-listing']);
    }
    // Handle other subjects here if needed
  }

  constructor(private router: Router) { }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  userStats = {
    coins: 0,
    streak: 1,
    xp: '5 XP'
  };

  stories = [
    { name: 'Survival Saturday', isLive: true, image: 'assets/survival.png' }, // Placeholder
    { name: 'You', isLive: false, image: 'assets/user.png' },
    { name: 'AnilPatel', isLive: true, image: 'assets/user2.png' },
    { name: 'MathLet...', isLive: true, image: 'assets/user3.png' },
    { name: 'Shourya', isLive: false, image: 'assets/user4.png' }
  ];

  challenges = [
    { title: 'PUZZLE', type: 'puzzle' },
    { title: 'MATH', type: 'math' }
  ];

  duels = [
    { name: 'MATH', icon: '⏩' },
    { name: 'PUZZLE', icon: '🧩' },
    { name: 'MEMORY', icon: '🧠' },
    { name: 'CLASSICAL', icon: '👑' }
  ];

  gameModes = [
    { title: 'SPRINT DUELS', subtitle: 'RACE TO SOLVE THE MOST IN 1 MINUTE', tag: 'MATH' },
    { title: 'FASTEST FINGERS', subtitle: 'BATTLE...', tag: 'MATH' }
  ];
}
