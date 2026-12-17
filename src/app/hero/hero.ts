import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section id="accueil"
      class="relative flex min-h-[calc(100svh-1.5rem)] items-center overflow-hidden rounded-[2rem] bg-marine md:rounded-[3rem]">
      <img src="images/hero.jpg" alt="" fetchpriority="high"
        class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-linear-to-r from-marine/95 via-marine/75 to-marine/20"></div>

      <div class="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-16">
        <p class="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-citron md:text-sm">
          <span class="h-px w-8 shrink-0 bg-citron md:w-10"></span>
          Solutions de service pour vos propriétés
        </p>

        <h1 class="mt-6 max-w-4xl font-titre text-5xl font-bold leading-[1.05] text-white md:text-7xl lg:text-8xl">
          Des espaces propres qui vous <span class="text-citron">valorisent</span>
        </h1>

        <p class="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-xl">
          Profitez d’un nettoyage haut de gamme, pensé pour vos besoins, et retrouvez un environnement propre, sain et impeccable.
        </p>

        <div class="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a href="#devis"
            class="inline-flex items-center gap-2 rounded-full bg-citron px-6 py-3.5 text-lg font-bold text-marine transition hover:bg-white md:px-8 md:py-4 md:text-xl">
            Demander un devis
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75"
              stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#services"
            class="rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-lg font-bold text-white backdrop-blur transition hover:bg-white/20 md:px-8 md:py-4 md:text-xl">
            Nos services
          </a>
        </div>
      </div>
    </section>
  `,
})
export class Hero {}