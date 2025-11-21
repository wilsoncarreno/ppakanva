import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { FormBuilder, Validators } from '@angular/forms';
import { KanbanService } from './kanban.service';
import { KanbanTask, KanbanStatus } from './task.model';

@Component({
  selector: 'app-kanban-board',
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.css']
})
export class KanbanBoardComponent implements OnInit {
  pending: KanbanTask[] = [];
  inProgress: KanbanTask[] = [];
  done: KanbanTask[] = [];

  creating = false;

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['']
  });

  constructor(private fb: FormBuilder, private kanban: KanbanService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.kanban.getTasks().subscribe(tasks => {
      this.pending = tasks.filter(t => t.status === 'Pending');
      this.inProgress = tasks.filter(t => t.status === 'InProgress');
      this.done = tasks.filter(t => t.status === 'Done');
    });
  }

  drop(event: CdkDragDrop<KanbanTask[]>, status: KanbanStatus): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    const moved = event.container.data[event.currentIndex];
    this.kanban.updateStatus(moved.id, status).subscribe();
  }

  openCreate(): void {
    this.creating = true;
    this.form.reset();
  }

  cancelCreate(): void {
    this.creating = false;
  }

  create(): void {
    if (this.form.invalid) {
      return;
    }
    const { title, description } = this.form.value;
    this.kanban.createTask({
      title: title!,
      description: description || '',
      status: 'Pending'
    }).subscribe(() => {
      this.creating = false;
      this.load();
    });
  }

  exportPdf(): void {
    this.kanban.exportPdf().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kanban-tasks.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  exportExcel(): void {
    this.kanban.exportExcel().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kanban-tasks.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}

