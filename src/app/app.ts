import { Component } from '@angular/core';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Apropos } from './apropos/apropos';
import { Process } from './process/process';
import { Faq } from './faq/faq';
import { Avis } from './avis/avis';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services, Apropos, Process, Faq, Avis, Contact, Footer],
  templateUrl: './app.html',
})
export class App {}