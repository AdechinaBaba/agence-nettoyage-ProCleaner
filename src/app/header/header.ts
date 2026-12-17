import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="absolute inset-x-0 top-0 z-20 px-4 pt-3 md:px-12">
      <nav aria-label="Navigation principale"
        class="mx-auto max-w-7xl rounded-[2.25rem] border border-white/15 bg-marine/80 px-5 py-3 backdrop-blur-md">
        <div class="flex items-center justify-between gap-4">
          <a href="#accueil" class="font-titre text-lg font-bold leading-tight text-white">
            Pro Cleaner <span class="text-citron">Service</span>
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
            aria-controls="menu-mobile" class="rounded-full border border-white/30 px-4 py-2 text-sm text-white lg:hidden">
            {{ ouvert() ? 'Fermer' : 'Menu' }}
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

  liens = [
    { id: 'accueil', nom: 'Accueil' },
    { id: 'services', nom: 'Services' },
    { id: 'apropos', nom: 'À propos' },
    { id: 'realisations', nom: 'Réalisations' },
    { id: 'avis', nom: 'Avis' },
    { id: 'contact', nom: 'Contact' },
  ];
}