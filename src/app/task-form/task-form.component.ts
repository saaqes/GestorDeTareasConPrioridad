import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../task.interface';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<Task>();

  title: string = '';
  description: string = '';
  priority: 'Alta' | 'Media' | 'Baja' = 'Media';

  onSubmit(): void {
    if (!this.title.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: this.title.trim(),
      description: this.description.trim(),
      priority: this.priority,
      completed: false,
    };

    this.taskCreated.emit(newTask);
    this.resetForm();
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.priority = 'Media';
  }
}
