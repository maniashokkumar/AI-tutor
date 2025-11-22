import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';

interface User {
  id?: string;
  rank: number;
  name: string;
  points: number;
  avatar: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
}

@Component({
  selector: 'app-leader-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leader-board.component.html',
  styleUrl: './leader-board.component.scss'
})
export class LeaderBoardComponent implements OnInit {
  topThree: User[] = [];
  otherUsers: User[] = [];
  currentUserId = 'u99'; // Change this to test different scenarios (u1, u4, u10, or non-existent)

  constructor(private location: Location) { }

  ngOnInit() {
    // Mock Data with IDs
    const allUsers: User[] = [
      { id: 'u1', rank: 1, name: 'Ronald', points: 10000, avatar: 'assets/avatars/1.png' },
      { id: 'u2', rank: 2, name: 'Norris', points: 139, avatar: 'assets/avatars/2.png' },
      { id: 'u3', rank: 3, name: 'Tony', points: 127, avatar: 'assets/avatars/3.png' },
      { id: 'u4', rank: 4, name: 'Bhavna Mepani', points: 91, avatar: 'assets/avatars/4.png', trend: 'up', trendValue: 2 },
      { id: 'u5', rank: 5, name: 'Robin', points: 82, avatar: 'assets/avatars/5.png', trend: 'up', trendValue: 1 },
      { id: 'u6', rank: 6, name: 'Taran', points: 79, avatar: 'assets/avatars/6.png', trend: 'down', trendValue: 2 },
      { id: 'u7', rank: 7, name: 'Mike', points: 65, avatar: 'assets/avatars/7.png', trend: 'up', trendValue: 3 },
      { id: 'u8', rank: 8, name: 'Andrew', points: 61, avatar: 'assets/avatars/8.png', trend: 'up', trendValue: 1 },
      { id: 'u9', rank: 9, name: 'William', points: 58, avatar: 'assets/avatars/9.png', trend: 'neutral' },
      { id: 'u10', rank: 10, name: 'Sarah', points: 55, avatar: 'assets/avatars/10.png', trend: 'up', trendValue: 4 },
    ];

    // Find current user
    const currentUserIndex = allUsers.findIndex(u => u.id === this.currentUserId);

    if (currentUserIndex !== -1) {
      // User exists in list
      allUsers[currentUserIndex].name = 'You';

      // If user is not in top 3, move them to index 3 (4th position)
      if (currentUserIndex > 2) {
        const currentUser = allUsers.splice(currentUserIndex, 1)[0];
        allUsers.splice(3, 0, currentUser);
      }
    } else {
      // User not in list, insert at 4th position with mock data
      const currentUser: User = {
        id: this.currentUserId,
        rank: 15, // Example rank
        name: 'You',
        points: 45,
        avatar: 'assets/avatars/default.png',
        trend: 'neutral'
      };
      allUsers.splice(3, 0, currentUser);
    }

    this.topThree = allUsers.slice(0, 3);
    this.otherUsers = allUsers.slice(3);
  }

  goBack() {
    this.location.back();
  }
}
