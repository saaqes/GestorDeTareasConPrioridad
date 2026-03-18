import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../task.interface';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<number>();
  @Output() toggleTask = new EventEmitter<number>();

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      Alta:  'badge-alta',
      Media: 'badge-media',
      Baja:  'badge-baja',
    };
    return map[priority] ?? '';
  }

  onDelete(id: number): void {
    this.deleteTask.emit(id);
  }

  onToggle(id: number): void {
    this.toggleTask.emit(id);
  }
}
