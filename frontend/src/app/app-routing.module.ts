import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { KanbanBoardComponent } from './kanban/kanban-board.component';
import { TaskCrudComponent } from './tasks/task-crud.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'kanban', pathMatch: 'full' },
      { path: 'kanban', component: KanbanBoardComponent },
      { path: 'tasks', component: TaskCrudComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
