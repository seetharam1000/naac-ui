import { Component, OnInit, signal } from '@angular/core';
import { AuthService } from '../../shared/auth.service';
import { Department, DepartmentService } from './department.service';

type StatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE';

@Component({
  selector: 'app-departments',
  standalone: false,
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css',
})
export class DepartmentsComponent implements OnInit {
  readonly departments = signal<Department[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  selectedDepartment: Department | null = null;
  searchTerm = '';
  statusFilter: StatusFilter = 'ALL';

  constructor(
    private readonly departmentService: DepartmentService,
    private readonly auth: AuthService,
  ) {}

  get isAdmin(): boolean {
    return this.auth.currentUser?.role === 'ADMIN';
  }

  getDepartmentIcon(departmentName: string): string {
    switch (departmentName.trim().toUpperCase()) {
      case 'CSE':
        return '💻';
      case 'CSE-CYS':
        return '◇';
      case 'IT':
        return '▣';
      case 'AIDS':
        return '◎';
      case 'ECE':
        return '🔌';
      case 'EEE':
        return '⚡';
      case 'MECH':
        return '🛠️';
      case 'CIVIL':
        return '🏢';
      default:
        return '▦';
    }
  }

  get filteredDepartments(): Department[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.departments().filter((department) => {
      const matchesSearch =
        !query ||
        [department.departmentName, department.hod ?? '', department.program]
          .some((value) => value.toLowerCase().includes(query));
      const matchesStatus =
        this.statusFilter === 'ALL' ||
        department.status.toUpperCase() === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
  }

  async ngOnInit(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      if (this.isAdmin) {
        this.departments.set(await this.departmentService.getAllDepartments());
      } else {
        const departmentId = this.auth.currentUser?.departmentId?.trim();
        if (!departmentId) {
          throw new Error('Your department ID is not available. Contact an administrator.');
        }
        const department = await this.departmentService.getDepartmentById(departmentId);
        this.departments.set(department ? [department] : []);
      }
    } catch (error: unknown) {
      this.error.set(
        error instanceof Error ? error.message : 'Department information could not be loaded.',
      );
    } finally {
      this.loading.set(false);
    }
  }
}
