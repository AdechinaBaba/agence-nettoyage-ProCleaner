import { Component } from '@angular/core';

@Component({
  selector: 'app-apropos',
  template: `
    <section id="apropos" class="relative scroll-mt-4 overflow-hidden bg-marine px-5 py-20 md:px-12 md:py-28">
      <div class="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-azur/20 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-citron/10 blur-3xl"></div>

      <div class="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div class="relative mb-8 lg:mb-0">
          <div class="absolute -right-3 -top-3 h-full w-full rounded-3xl border-2 border-citron/60"></div>
          <div class="relative aspect-[4/5] overflow-hidden rounded-3xl bg-linear-to-br from-azur/40 to-marine ring-1 ring-white/10 sm:aspect-[5/4] lg:aspect-[4/5]">
            <video autoplay muted [muted]="true" loop playsinline preload="metadata"
              poster="images/apropos.jpg" aria-label="Une équipe Pro Cleaner Service au travail"
              class="h-full w-full object-cover">
              <source src="videos/apropos.webm" type="video/webm" />
              <source src="videos/apropos.mp4" type="video/mp4" />
            </video>
          </div>

          <div class="absolute -bottom-6 left-4 flex max-w-[16rem] items-center gap-4 rounded-2xl bg-citron p-4 text-marine shadow-2xl md:-left-6 md:p-5">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" class="h-9 w-9 shrink-0">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <p class="font-titre text-base font-bold leading-snug">Votre satisfaction, notre exigence</p>
          </div>
        </div>

        <div>
          <p class="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-citron md:text-sm">
            <span class="h-px w-8 shrink-0 bg-citron md:w-10"></span>
            À propos
          </p>
          <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-white md:text-5xl">
            La propreté est notre métier, <span class="text-citron">votre sérénité</span> notre priorité
          </h2>
          <p class="mt-6 text-base leading-relaxed text-white/75 md:text-lg">
            Pro Cleaner Service accompagne les particuliers comme les entreprises avec un service de nettoyage et
            d’entretien soigné. À chaque intervention, la même méthode : comprendre votre besoin, travailler avec
            rigueur et vous laisser un espace impeccable.
          </p>

          <ul class="mt-10 grid gap-6 sm:grid-cols-2">
            @for (v of valeurs; track v.titre) {
              <li class="flex gap-4">
                <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-citron ring-1 ring-white/15">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                    stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6">
                    @for (d of v.icone; track d) {
                      <path [attr.d]="d" />
                    }
                  </svg>
                </span>
                <div>
                  <h3 class="font-titre text-lg font-bold text-white">{{ v.titre }}</h3>
                  <p class="mt-1 text-sm leading-relaxed text-white/65">{{ v.texte }}</p>
                </div>
              </li>
            }
          </ul>

          <a href="#contact"
            class="mt-12 inline-flex items-center gap-2 rounded-full bg-citron px-7 py-4 text-lg font-bold text-marine transition hover:bg-white">
            Parler à notre équipe
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75"
              stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class Apropos {
  valeurs = [
    {
      titre: 'Équipe formée et fiable',
      texte: 'Des agents sérieux, ponctuels et respectueux de vos lieux.',
      icone: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
        'M22 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
      ],
    },
    {
      titre: 'Matériel adapté',
      texte: 'Chaque surface est traitée avec les bons produits et la bonne méthode.',
      icone: [
        'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z',
        'M20 3v4', 'M22 5h-4', 'M4 17v2', 'M5 18H3',
      ],
    },
    {
      titre: 'Service sur mesure',
      texte: 'Une offre ajustée à vos besoins, à vos horaires et à votre budget.',
      icone: [
        'M21 4h-7', 'M10 4H3', 'M21 12h-9', 'M8 12H3', 'M21 20h-5', 'M12 20H3',
        'M14 2v4', 'M8 10v4', 'M16 18v4',
      ],
    },
    {
      titre: 'Souci du détail',
      texte: 'Nous vérifions chaque recoin avant de quitter les lieux.',
      icone: ['M21 21l-4.34-4.34', 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm8.5 11 2 2 3.5-3.5'],
    },
  ];
}