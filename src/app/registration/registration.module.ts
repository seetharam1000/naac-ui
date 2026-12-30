import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { RegistrationComponent } from './registration.component';

@NgModule({
  declarations: [RegistrationComponent],
  imports: [
    FormsModule,
    MatButtonModule,
    RouterModule.forChild([{ path: '', component: RegistrationComponent }]),
  ],
})
export class RegistrationModule {}
