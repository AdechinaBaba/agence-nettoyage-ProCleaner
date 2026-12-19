import { Component } from '@angular/core';
import { LIEN_GOOGLE_MAPS } from '../contact-info';

@Component({
  selector: 'app-avis',
  template: `
    <section id="avis" class="relative scroll-mt-4 overflow-hidden bg-marine py-20 md:py-28">
      <div class="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-azur/25 blur-3xl"></div>

      <div class="relative mx-auto max-w-3xl px-5 text-center md:px-12">
        <p class="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-citron md:text-sm">
          <span class="h-px w-8 shrink-0 bg-citron md:w-10"></span>
          Avis clients
          <span class="h-px w-8 shrink-0 bg-citron md:w-10"></span>
        </p>
        <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-white md:text-5xl">
          Ils nous ont fait <span class="text-citron">confiance</span>
        </h2>
        <p class="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
          Des avis authentiques, publiés par nos clients sur Google Maps.
        </p>
      </div>

      <div class="relative mx-auto mt-14 max-w-6xl space-y-4 md:space-y-6">
        @for (rangee of rangees; track rangee.duree) {
          <div class="rangee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div class="piste flex w-max" [class.piste-inverse]="rangee.inverse" [style.animation-duration]="rangee.duree">
              @for (copie of copies; track copie) {
                <div class="flex shrink-0 items-center gap-4 pr-4 md:gap-6 md:pr-6" [attr.aria-hidden]="copie > 0 ? 'true' : null">
                  @for (src of rangee.images; track src) {
                    <img [src]="src" [alt]="copie === 0 ? 'Avis client Google Maps' : ''" loading="lazy" draggable="false"
                      class="h-auto w-64 select-none rounded-2xl bg-white shadow-xl ring-1 ring-white/10 sm:w-72 md:w-80" />
                  }
                </div>
              }
            </div>
          </div>
        }
      </div>

      @if (lienGoogle) {
        <div class="relative mt-12 text-center">
          <a [href]="lienGoogle" target="_blank" rel="noopener"
            class="inline-flex items-center gap-2 rounded-full bg-citron px-7 py-4 text-lg font-bold text-marine transition hover:bg-white">
            Voir tous les avis sur Google
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75"
              stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      }
    </section>
  `,
  styles: `
    @keyframes defiler {
      from { transform: translateX(0); }
      to { transform: translateX(-25%); }
    }
    .piste { animation: defiler 45s linear infinite; }
    .piste-inverse { animation-direction: reverse; }
    @media (hover: hover) and (pointer: fine) {
      .rangee:hover .piste { animation-play-state: paused; }
    }
    @media (prefers-reduced-motion: reduce) {
      .piste { animation: none; }
      .rangee { overflow-x: auto; }
    }
  `,
})
export class Avis {
  lienGoogle = LIEN_GOOGLE_MAPS;

  // 4 copies de la série : le défilement boucle sans coupure, même sur très grand écran
  copies = [0, 1, 2, 3];

  // Place tes captures dans public/images/avis/ (modifie les noms ou l'extension ici si besoin)
  private captures = [1, 2, 3, 4, 5].map((n) => `images/avis/avis-${n}.jpg`);

  rangees = [
    // Rangée 1 : de la droite vers la gauche
    { images: this.captures, duree: '45s', inverse: false },
    // Rangée 2 : de la gauche vers la droite, ordre décalé pour varier
    { images: [...this.captures.slice(2), ...this.captures.slice(0, 2)], duree: '55s', inverse: true },
  ];
}