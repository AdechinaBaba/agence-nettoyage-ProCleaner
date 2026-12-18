import { Component } from '@angular/core';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Apropos } from './apropos/apropos';
import { Process } from './process/process';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services, Apropos, Process],
  templateUrl: './app.html',
})
export class App {}