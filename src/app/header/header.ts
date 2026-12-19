import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="fixed inset-x-0 top-0 z-50 px-6 transition-all duration-300 md:px-20"
      [class]="scrolle() ? 'pt-3' : 'pt-6'">
      <nav aria-label="Navigation principale"
        class="mx-auto max-w-7xl rounded-[2.25rem] border border-white/15 px-5 py-3 backdrop-blur-md transition-colors duration-300"
        [class]="scrolle() ? 'bg-marine/95 shadow-2xl shadow-black/20' : 'bg-marine/80'">
        <div class="flex items-center justify-between gap-4">
          <a href="#accueil" aria-label="Pro Cleaner Service, retour à l’accueil" class="shrink-0">
            <img src="images/logo.png" alt="Pro Cleaner Service" class="h-9 w-auto md:h-10" />
          </a>

          <ul class="hidden items-center gap-7 lg:flex">
            @for (lien of liens; track lien.id) {
              <li>
                <a [href]="'#' + lien.id"
                  class="text-xs font-semibold uppercase tracking-[0.15em] text-white/80 transition hover:text-citron">
                  {{ lien.nom }}
                </a>
              </li>
            }
          </ul>

          <a href="#devis"
            class="hidden rounded-full bg-citron px-6 py-3 text-xs font-bold uppercase tracking-wider text-marine transition hover:bg-white lg:block">
            Devis gratuit
          </a>

          <button type="button" (click)="ouvert.set(!ouvert())" [attr.aria-expanded]="ouvert()"
            aria-controls="menu-mobile" [attr.aria-label]="ouvert() ? 'Fermer le menu' : 'Ouvrir le menu'"
            class="relative h-11 w-11 shrink-0 rounded-full bg-white/10 lg:hidden">
            <span class="absolute left-3 h-0.5 w-5 rounded-full bg-white transition-all duration-300"
              [class]="ouvert() ? 'top-[21px] rotate-45' : 'top-[15px]'"></span>
            <span class="absolute left-3 top-[21px] h-0.5 w-5 rounded-full bg-citron transition-opacity duration-300"
              [class.opacity-0]="ouvert()"></span>
            <span class="absolute left-3 h-0.5 w-5 rounded-full bg-white transition-all duration-300"
              [class]="ouvert() ? 'top-[21px] -rotate-45' : 'top-[27px]'"></span>
          </button>
        </div>

        @if (ouvert()) {
          <ul id="menu-mobile" class="mt-4 flex flex-col gap-4 border-t border-white/15 py-4 lg:hidden">
            @for (lien of liens; track lien.id) {
              <li><a [href]="'#' + lien.id" (click)="ouvert.set(false)" class="block text-white">{{ lien.nom }}</a></li>
            }
            <li>
              <a href="#devis" (click)="ouvert.set(false)"
                class="block rounded-full bg-citron py-3 text-center font-semibold text-marine">Devis gratuit</a>
            </li>
          </ul>
        }
      </nav>
    </header>
  `,
})
export class Header {
  ouvert = signal(false);
  scrolle = signal(false);

  @HostListener('window:scroll')
  surDefilement() {
    this.scrolle.set(window.scrollY > 40);
  }

  liens = [
    { id: 'accueil', nom: 'Accueil' },
    { id: 'services', nom: 'Services' },
    { id: 'apropos', nom: 'À propos' },
    { id: 'realisations', nom: 'Réalisations' },
    { id: 'avis', nom: 'Avis' },
    { id: 'contact', nom: 'Contact' },
  ];
}