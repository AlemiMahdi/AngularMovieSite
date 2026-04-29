import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HemComponent } from './hem/hem.component';
import { FilmerComponent } from './filmer/filmer.component';
import { SerierComponent } from './serier/serier.component';
import { FavoriterComponent } from './favoriter/favoriter.component';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './header/header.component';
import { TillToppenKnappComponent } from './till-toppen-knapp/till-toppen-knapp.component';

@NgModule({
  declarations: [
    AppComponent,
    HemComponent,
    FilmerComponent,
    SerierComponent,
    FavoriterComponent,
    HeaderComponent,
    TillToppenKnappComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
