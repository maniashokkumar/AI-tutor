import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-initial-assement',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './initial-assement.component.html',
  styleUrl: './initial-assement.component.scss'
})
export class InitialAssementComponent {
  @Output() startAssessment = new EventEmitter<string>();

  onStart(subject: string) {
    this.startAssessment.emit(subject);
    // TODO: Navigate to actual assessment page or logic
    console.log(`Assessment Started: ${subject}`);
  }
}
