import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h2>Dashboard</h2>
      <p>Register students and manage their details.</p>
      <p>Total students: <strong>{{ total }}</strong></p>
      <a routerLink="/students">Manage students</a>
    </section>
  `,
})
export class Dashboard {
  total = inject(StudentService).getAll().length;
}
