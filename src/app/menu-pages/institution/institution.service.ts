import { Injectable } from '@angular/core';
import { GraphqlApiService } from '../../shared/graphql-api.service';

export interface InstitutionInput {
  academicYear: string;
  institutionName: string;
  institutionType: string;
  affiliationStatus: string;
  affiliatingUniversity: string | null;
}

export interface InstitutionSaveResult extends InstitutionInput {
  profileTitle?: string | null;
  description?: string | null;
  status: boolean | null;
  message: string | null;
  createdDate: string | null;
  updatedDate: string | null;
}

@Injectable({ providedIn: 'root' })
export class InstitutionService {
  constructor(private readonly api: GraphqlApiService) {}

  async getInstitution(
    academicYear: string,
  ): Promise<InstitutionSaveResult | null> {
    const data = await this.api.request<{
      institution: InstitutionSaveResult | null;
    }>(
      `query InstitutionByAcademicYear($academicYear: ID!) {
        institution(academicYear: $academicYear) {
          academicYear
          institutionName
          profileTitle
          description
          institutionType
          affiliationStatus
          affiliatingUniversity
          createdDate
          updatedDate
          status
          message
        }
      }`,
      { academicYear },
    );
    return data.institution;
  }

  async saveInstitution(input: InstitutionInput): Promise<InstitutionSaveResult> {
    const data = await this.api.request<{
      saveInstitution: InstitutionSaveResult;
    }>(
      `mutation SaveInstitution($input: InstitutionInput!) {
        saveInstitution(input: $input) {
          status
          message
          academicYear
          institutionName
          institutionType
          affiliationStatus
          affiliatingUniversity
          createdDate
          updatedDate
        }
      }`,
      { input },
    );
    return data.saveInstitution;
  }
}
