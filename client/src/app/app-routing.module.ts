
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CensusListComponent } from './census-list.component';
import { CensusCreateComponent } from './census-create.component';
import { CensusEditComponent } from './census-edit.component';

const routes: Routes = [
  {
    path: '',
    component: CensusListComponent
  },
  {
    path: 'census-create',
    component: CensusCreateComponent
  },
  {
    path: 'census-edit/:id',
    component: CensusEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
