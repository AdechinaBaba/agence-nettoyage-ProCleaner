import { Component } from '@angular/core';
import { Header } from './header/header';
import { Hero } from './hero/hero';

@Component({
  selector: 'app-root',
  imports: [Header, Hero],
  templateUrl: './app.html',
})
export class App {}