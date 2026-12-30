import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { RecordsComponent } from './records.component';

@NgModule({
  declarations: [RecordsComponent],
  imports: [
    FormsModule,
    MatButtonModule,
    RouterModule.forChild([{ path: '', component: RecordsComponent }]),
  ],
})
export class RecordsModule {}
