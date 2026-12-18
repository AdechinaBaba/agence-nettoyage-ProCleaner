import { Component } from '@angular/core';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Services } from './services/services';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services],
  templateUrl: './app.html',
})
export class App {}