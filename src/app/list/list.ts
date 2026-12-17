import { Component, computed, signal } from '@angular/core';
import { EMPLOYEES } from '../employee.mock';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  readonly employees = signal(EMPLOYEES);
  readonly search = signal('');

  readonly filteredEmployees = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.employees().filter(e =>
      `${e.employeeCode} ${e.firstName} ${e.lastName} ${e.department}`
        .toLowerCase()
        .includes(term)
    );
  });

  onDelete(id: number): void {
    // TODO (Kshitiz): connect to EmployeeService.deleteEmployee()
    console.log('Delete', id);
  }
}