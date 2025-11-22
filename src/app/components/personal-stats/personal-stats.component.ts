import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-personal-stats',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './personal-stats.component.html',
  styleUrl: './personal-stats.component.scss'
})
export class PersonalStatsComponent {
  // User Stats
  stats = {
    coins: 2450,
    streak: 12,
    xp: 15400,
    level: 15
  };

  // Chart Data
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 90],
        label: 'Weekly Activity (XP)',
        fill: true,
        tension: 0.4,
        borderColor: '#b8b4f0',
        backgroundColor: 'rgba(184, 180, 240, 0.2)',
        pointBackgroundColor: '#fff',
        pointBorderColor: '#b8b4f0',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#b8b4f0'
      }
    ]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 10,
        cornerRadius: 8,
        displayColors: false
      }
    },
    scales: {
      x: {
        grid: { display: false, color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#a0a0a0' }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#a0a0a0' },
        beginAtZero: true
      }
    }
  };

  // Bar Chart Data (Subject Proficiency)
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Math', 'English', 'Science', 'History', 'Art'],
    datasets: [
      {
        data: [85, 72, 90, 65, 88],
        label: 'Proficiency (%)',
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1,
        borderRadius: 5
      }
    ]
  };

  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 10,
        cornerRadius: 8,
        displayColors: false
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#a0a0a0' }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#a0a0a0' },
        beginAtZero: true,
        max: 100
      }
    }
  };

  constructor(private location: Location) { }

  goBack() {
    this.location.back();
  }
}
