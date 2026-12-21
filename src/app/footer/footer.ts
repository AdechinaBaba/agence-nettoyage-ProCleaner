import { Component } from '@angular/core';
import { LIEN_APPEL, NUMERO_AFFICHE, lienWhatsapp } from '../contact-info';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="bg-[#06121f] px-5 pt-16 text-white md:px-12 md:pt-20">
      <div class="mx-auto max-w-7xl">
        <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:gap-10">
          <div>
            <a href="#accueil" aria-label="Pro Cleaner Service, retour à l’accueil" class="inline-block">
              <img src="images/logo.png" alt="Pro Cleaner Service" class="h-11 w-auto" />
            </a>
            <p class="mt-5 max-w-xs leading-relaxed text-white/60">
              Services de nettoyage et d’entretien pour particuliers et entreprises.
            </p>
          </div>

          <nav aria-label="Pied de page">
            <h3 class="font-titre text-sm font-bold uppercase tracking-[0.2em] text-citron">Navigation</h3>
            <ul class="mt-5 space-y-3">
              @for (l of liens; track l.id) {
                <li><a [href]="'#' + l.id" class="text-white/70 transition hover:text-white">{{ l.nom }}</a></li>
              }
            </ul>
          </nav>

          <div>
            <h3 class="font-titre text-sm font-bold uppercase tracking-[0.2em] text-citron">Services</h3>
            <ul class="mt-5 space-y-3">
              @for (s of services; track s) {
                <li><a href="#services" class="text-white/70 transition hover:text-white">{{ s }}</a></li>
              }
            </ul>
          </div>

          <div>
            <h3 class="font-titre text-sm font-bold uppercase tracking-[0.2em] text-citron">Contact</h3>
            <ul class="mt-5 space-y-4 text-white/70">
              <li class="flex items-start gap-3">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-5 w-5 shrink-0 text-citron">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                </svg>
                <span>BP : 1938,<br />Abomey-Calavi, Bénin</span>
              </li>
              <li>
                <a [href]="appel" class="flex items-center gap-3 transition hover:text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 shrink-0 text-citron">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                  {{ numero }}
                </a>
              </li>
              <li>
                <a [href]="whatsapp" target="_blank" rel="noopener" class="flex items-center gap-3 transition hover:text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 shrink-0 text-citron">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  </svg>
                  Écrire sur WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row">
          <p>© {{ annee }} Pro Cleaner Service. Tous droits réservés.</p>
          <a href="#accueil"
            class="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/70 transition hover:border-citron hover:text-citron">
            Retour en haut
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  annee = new Date().getFullYear();
  numero = NUMERO_AFFICHE;
  appel = LIEN_APPEL;
  whatsapp = lienWhatsapp('Bonjour, j’ai une question.');

  liens = [
    { id: 'accueil', nom: 'Accueil' },
    { id: 'services', nom: 'Services' },
    { id: 'apropos', nom: 'À propos' },
    { id: 'processus', nom: 'Le processus' },
    { id: 'avis', nom: 'Avis clients' },
    { id: 'faq', nom: 'FAQ' },
    { id: 'contact', nom: 'Contact' },
  ];

  services = [
    'Nettoyage de bureaux',
    'Maison et appartement',
    'Entretien après chantier',
    'Canapé et moquette',
  ];
}