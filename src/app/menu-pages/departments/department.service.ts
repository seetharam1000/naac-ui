import { Injectable } from '@angular/core';
import { GraphqlApiService } from '../../shared/graphql-api.service';

export interface Department {
  id: string;
  departmentName: string;
  hod: string | null;
  facultyCount: number;
  studentCount: number;
  program: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  constructor(private readonly api: GraphqlApiService) {}

  async getAllDepartments(): Promise<Department[]> {
    const data = await this.api.request<{ departments: Department[] }>(
      `query FetchAllDepartments {
        departments {
          id
          departmentName
          hod
          facultyCount
          studentCount
          program
          status
        }
      }`,
    );
    return data.departments;
  }

  async getDepartmentById(id: string): Promise<Department | null> {
    const data = await this.api.request<{ department: Department | null }>(
      `query DepartmentById($id: ID!) {
        department(id: $id) {
          id
          departmentName
          hod
          facultyCount
          studentCount
          program
          status
        }
      }`,
      { id },
    );
    return data.department;
  }
}
