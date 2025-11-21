import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  error: string | null = null;

  form = this.fb.group({
    email: ['doc_js_galindofesc.edu.co', [Validators.required, Validators.email]],
    password: ['0123456789', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    const { email, password } = this.form.value;
    this.error = null;

    this.auth.login(email!, password!)
      .subscribe({
        next: () => this.router.navigate(['/kanban']),
        error: () => this.error = 'Credenciales inválidas'
      });
  }
}

