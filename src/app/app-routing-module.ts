import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ProdutosPagina } from './produtos-pagina/produtos-pagina';
import { Sobre } from './sobre/sobre';
import { ProdutosSobre } from './produtos-sobre/produtos-sobre';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'produtos-pagina', component: ProdutosPagina},
  { path: 'sobre', component: Sobre},
  { path: 'produtos-sobre/:id', component: ProdutosSobre},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
