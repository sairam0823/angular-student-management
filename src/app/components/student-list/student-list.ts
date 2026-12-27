import { Component, input, output } from '@angular/core';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  template: `
    @if (students().length === 0) {
      <p>No students found.</p>
    } @else {
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Age</th><th>Actions</th></tr>
          </thead>
          <tbody>
            @for (s of students(); track s.id) {
              <tr>
                <td>{{ s.id }}</td>
                <td>{{ s.fullName }}</td>
                <td>{{ s.email }}</td>
                <td>{{ s.course }}</td>
                <td>{{ s.age }}</td>
                <td>
                  <button type="button" (click)="edit.emit(s)">Edit</button>
                  <button type="button" class="danger" (click)="remove.emit(s)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
})
export class StudentList {
  students = input.required<Student[]>();
  edit = output<Student>();
  remove = output<Student>();
}
