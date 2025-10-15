import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';

import { DashboardComponent } from '../modules/dashboard/components/dashboard/dashboard.component'


@NgModule({
  declarations: [
    DashboardComponent
  ],
  imports: [
    CommonModule,
    SharedRoutingModule
  ],
  exports: [
    DashboardComponent
  ]
})
export class SharedModule { }
