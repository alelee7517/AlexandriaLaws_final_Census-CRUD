
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CensusCreateComponent } from './census-create.component';
import { CensusListComponent } from './census-list.component';
import { CensusEditComponent } from './census-edit.component';

@NgModule({
  declarations: [
    AppComponent,
    CensusCreateComponent,
    CensusListComponent,
    CensusEditComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
