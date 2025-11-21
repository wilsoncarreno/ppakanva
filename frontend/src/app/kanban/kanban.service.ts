import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { KanbanTask, KanbanStatus } from './task.model';

@Injectable({ providedIn: 'root' })
export class KanbanService {
  private readonly apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<KanbanTask[]> {
    return this.http.get<KanbanTask[]>(`${this.apiUrl}/tasks`);
  }

  createTask(task: Partial<KanbanTask>): Observable<KanbanTask> {
    return this.http.post<KanbanTask>(`${this.apiUrl}/tasks`, task);
  }

  updateTask(id: number, task: Partial<KanbanTask>): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/tasks/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tasks/${id}`);
  }

  updateStatus(id: number, status: KanbanStatus): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/tasks/${id}/status`, status);
  }

  exportPdf() {
    return this.http.get(`${this.apiUrl}/export/pdf`, { responseType: 'blob' });
  }

  exportExcel() {
    return this.http.get(`${this.apiUrl}/export/excel`, { responseType: 'blob' });
  }
}

