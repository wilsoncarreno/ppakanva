import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { KanbanService } from '../kanban/kanban.service';
import { KanbanTask, KanbanStatus } from '../kanban/task.model';

@Component({
  selector: 'app-task-crud',
  templateUrl: './task-crud.component.html',
  styleUrls: ['./task-crud.component.css']
})
export class TaskCrudComponent implements OnInit {
  tasks: KanbanTask[] = [];
  editing: KanbanTask | null = null;

  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    status: ['Pending' as KanbanStatus, Validators.required]
  });

  constructor(private fb: FormBuilder, private kanban: KanbanService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.kanban.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  startCreate(): void {
    this.editing = null;
    this.form.reset({
      title: '',
      description: '',
      status: 'Pending'
    });
  }

  startEdit(task: KanbanTask): void {
    this.editing = task;
    this.form.setValue({
      title: task.title,
      description: task.description || '',
      status: task.status
    });
  }

  cancel(): void {
    this.editing = null;
    this.form.reset({
      title: '',
      description: '',
      status: 'Pending'
    });
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }
    const { title, description, status } = this.form.value;

    if (!this.editing) {
      this.kanban.createTask({
        title: title!,
        description: description || '',
        status: status as KanbanStatus
      }).subscribe(() => {
        this.cancel();
        this.load();
      });
    } else {
      this.kanban.updateTask(this.editing.id, {
        title: title!,
        description: description || '',
        status: status as KanbanStatus
      }).subscribe(() => {
        this.cancel();
        this.load();
      });
    }
  }

  delete(task: KanbanTask): void {
    if (!confirm(`¿Eliminar la tarea "${task.title}"?`)) {
      return;
    }
    this.kanban.deleteTask(task.id).subscribe(() => this.load());
  }
}

