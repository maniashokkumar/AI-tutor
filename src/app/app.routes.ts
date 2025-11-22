import { Routes } from '@angular/router';
import { UserRegistrationComponent } from './components/user-registration/user-registration.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LeaderBoardComponent } from './components/leader-board/leader-board.component';
import { PersonalStatsComponent } from './components/personal-stats/personal-stats.component';
import { QuizListingComponent } from './components/quiz-listing/quiz-listing.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'user-registration',
        pathMatch: 'full'
    },
    {
        path: 'user-registration',
        component: UserRegistrationComponent
    },
    {
        path: 'dashboard',
        component: DashboardComponent
    },
    {
        path: 'leader-board',
        component: LeaderBoardComponent
    },
    {
        path: 'personal-stats',
        component: PersonalStatsComponent
    },
    {
        path: 'quiz-listing',
        component: QuizListingComponent
    }
];
