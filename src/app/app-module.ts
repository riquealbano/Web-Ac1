import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { ProdutosPagina } from './produtos-pagina/produtos-pagina';
import { ProdutosSobre } from './produtos-sobre/produtos-sobre';
import { Sobre } from './sobre/sobre';
import { MenuSuperior } from './menu-superior/menu-superior';

@NgModule({
  declarations: [
    App,
    Home,
    ProdutosPagina,
    ProdutosSobre,
    Sobre,
    MenuSuperior
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
