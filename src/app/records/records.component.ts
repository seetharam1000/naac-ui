import { Component, OnInit } from '@angular/core';
import { GraphqlApiService } from '../shared/graphql-api.service';
import { RecordInput, RecordItem } from '../shared/models';

@Component({
  selector: 'app-records',
  standalone: false,
  templateUrl: './records.component.html',
})
export class RecordsComponent implements OnInit {
  records: RecordItem[] = [];
  moduleFilter = 'NAAC';
  institutionFilter = '';
  editingId: string | null = null;
  record: RecordInput = this.blankRecord();
  error = '';
  notice = '';

  constructor(private readonly api: GraphqlApiService) {}

  ngOnInit(): void {
    void this.load();
  }

  private blankRecord(): RecordInput {
    return {
      module: 'NAAC',
      institutionId: '',
      academicYear: '2026-27',
      title: '',
      description: '',
      status: 'DRAFT',
      evidenceUrl: '',
    };
  }

  async load(): Promise<void> {
    this.error = '';
    this.notice = '';
    try {
      const data = await this.api.request<{ records: RecordItem[] }>(
        `query Records($module: String!, $institutionId: String) {
          records(module: $module, institutionId: $institutionId) {
            id
            module
            institutionId
            academicYear
            title
            description
            status
            evidenceUrl
            createdAt
            updatedAt
          }
        }`,
        {
          module: this.moduleFilter.trim(),
          institutionId: this.institutionFilter.trim() || null,
        },
      );
      this.records = data.records;
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'Could not load records.';
    }
  }

  startCreate(): void {
    this.editingId = null;
    this.record = {
      ...this.blankRecord(),
      module: this.moduleFilter.trim() || 'NAAC',
      institutionId: this.institutionFilter.trim(),
    };
  }

  startEdit(item: RecordItem): void {
    this.editingId = item.id;
    this.record = {
      module: item.module,
      institutionId: item.institutionId,
      academicYear: item.academicYear,
      title: item.title,
      description: item.description || '',
      status: item.status,
      evidenceUrl: item.evidenceUrl || '',
    };
  }

  cancelEdit(): void {
    this.editingId = null;
    this.record = this.blankRecord();
  }

  async save(): Promise<void> {
    this.error = '';
    this.notice = '';
    let successMessage = '';
    try {
      const input: RecordInput = {
        ...this.record,
        module: this.record.module.trim(),
        institutionId: this.record.institutionId.trim(),
        description: this.record.description?.trim() || null,
        evidenceUrl: this.record.evidenceUrl?.trim() || null,
      };
      if (this.editingId) {
        await this.api.request<{ updateRecord: RecordItem }>(
          `mutation UpdateRecord($id: ID!, $input: RecordInput!) {
            updateRecord(id: $id, input: $input) {
              id
              module
              institutionId
              academicYear
              title
              description
              status
              evidenceUrl
              createdAt
              updatedAt
            }
          }`,
          { id: this.editingId, input },
        );
        successMessage = 'Record updated';
      } else {
        await this.api.request<{ createRecord: RecordItem }>(
          `mutation CreateRecord($input: RecordInput!) {
            createRecord(input: $input) {
              id
              module
              institutionId
              academicYear
              title
              description
              status
              evidenceUrl
              createdAt
              updatedAt
            }
          }`,
          { input },
        );
        successMessage = 'Record created';
      }
      this.editingId = null;
      await this.load();
      if (!this.error) this.notice = successMessage;
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'Could not save record.';
    }
  }

  async delete(item: RecordItem): Promise<void> {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    this.error = '';
    this.notice = '';
    try {
      const data = await this.api.request<{ deleteRecord: boolean }>(
        `mutation DeleteRecord($id: ID!) {
          deleteRecord(id: $id)
        }`,
        { id: item.id },
      );
      if (!data.deleteRecord) throw new Error('The backend did not delete the record.');
      this.records = this.records.filter((record) => record.id !== item.id);
      this.notice = 'Record deleted';
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'Could not delete record.';
    }
  }
}
