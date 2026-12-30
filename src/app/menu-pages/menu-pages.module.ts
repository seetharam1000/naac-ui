import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { ApprovalsComponent } from './approvals/approvals.component';
import { DepartmentsComponent } from './departments/departments.component';
import { FacultyComponent } from './faculty/faculty.component';
import { InstitutionComponent } from './institution/institution.component';
import { IqacComponent } from './iqac/iqac.component';
import { NaacCriteriaComponent } from './naac-criteria/naac-criteria.component';
import { ReportsComponent } from './reports/reports.component';
import { SettingsComponent } from './settings/settings.component';
import { SsrAqarComponent } from './ssr-aqar/ssr-aqar.component';
import { StudentsComponent } from './students/students.component';

const routes: Routes = [
  { path: 'institution', component: InstitutionComponent },
  { path: 'departments', component: DepartmentsComponent },
  { path: 'faculty', component: FacultyComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'naac-criteria', component: NaacCriteriaComponent },
  { path: 'iqac', component: IqacComponent },
  { path: 'ssr-aqar', component: SsrAqarComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'approvals', component: ApprovalsComponent },
  { path: 'settings', component: SettingsComponent },
];

@NgModule({
  declarations: [
    ApprovalsComponent,
    DepartmentsComponent,
    FacultyComponent,
    InstitutionComponent,
    IqacComponent,
    NaacCriteriaComponent,
    ReportsComponent,
    SettingsComponent,
    SsrAqarComponent,
    StudentsComponent,
  ],
  imports: [FormsModule, RouterModule.forChild(routes)],
})
export class MenuPagesModule {}
