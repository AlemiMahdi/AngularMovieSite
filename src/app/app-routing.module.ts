import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HemComponent } from './hem/hem.component';
import { FilmerComponent } from './filmer/filmer.component';
import { SerierComponent } from './serier/serier.component';
import { FavoriterComponent } from './favoriter/favoriter.component';

const routes: Routes = [
  { path: '', component: HemComponent },
  { path: 'filmer', component: FilmerComponent },
  { path: 'serier', component: SerierComponent },
  { path: 'favoriter', component: FavoriterComponent },
  { path: '', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  exports: [RouterModule],
  imports: [RouterModule.forRoot(routes)],
})
export class AppRoutingModule {}
