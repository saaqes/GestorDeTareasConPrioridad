import { Component } from '@angular/core';
import { Task } from './task.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  tasks: Task[] = [];
  filter: 'all' | 'completed' | 'pending' = 'all';
  sortBy: 'none' | 'priority' | 'status' = 'none';

  get total(): number {
    return this.tasks.length;
  }

  get totalCompleted(): number {
    return this.tasks.filter((t) => t.completed).length;
  }

  get totalPending(): number {
    return this.tasks.filter((t) => !t.completed).length;
  }

  get filteredTasks(): Task[] {
    let list = [...this.tasks];

    if (this.filter === 'completed') {
      list = list.filter((t) => t.completed);
    } else if (this.filter === 'pending') {
      list = list.filter((t) => !t.completed);
    }

    if (this.sortBy === 'priority') {
      const order: Record<string, number> = { Alta: 0, Media: 1, Baja: 2 };
      list.sort((a, b) => order[a.priority] - order[b.priority]);
    } else if (this.sortBy === 'status') {
      list.sort((a, b) => (b.completed ? 1 : 0) - (a.completed ? 1 : 0));
    }

    return list;
  }

  onTaskCreated(task: Task): void {
    this.tasks.push(task);
  }

  onDeleteTask(id: number): void {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  onToggleTask(id: number): void {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }
}
