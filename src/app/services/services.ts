import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  template: `
    <section id="services" class="scroll-mt-4 bg-givre px-5 py-20 md:px-12 md:py-28">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-2xl">
          <p class="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-azur md:text-sm">
            <span class="h-px w-8 shrink-0 bg-azur md:w-10"></span>
            Nos services
          </p>
          <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-marine md:text-5xl">
            Une prestation pour <span class="text-azur">chaque besoin</span>
          </h2>
          <p class="mt-5 text-base leading-relaxed text-encre/70 md:text-lg">
            Des équipes formées, du matériel professionnel et un résultat net, que ce soit chez vous ou dans vos locaux.
          </p>
        </div>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          @for (s of services; track s.titre; let i = $index) {
            <article
              class="group relative flex flex-col overflow-hidden rounded-3xl border border-marine/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-marine hover:shadow-2xl md:p-8">
              <span
                class="absolute right-6 top-5 font-titre text-5xl font-bold text-marine/10 transition group-hover:text-citron/30">
                0{{ i + 1 }}
              </span>

              <div
                class="flex h-14 w-14 items-center justify-center rounded-2xl bg-marine text-citron transition duration-300 group-hover:bg-citron group-hover:text-marine">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                  stroke-linecap="round" stroke-linejoin="round" class="h-7 w-7">
                  @for (d of s.icone; track d) {
                    <path [attr.d]="d" />
                  }
                </svg>
              </div>

              <h3 class="mt-7 font-titre text-2xl font-bold leading-tight text-marine transition group-hover:text-white">
                {{ s.titre }}
              </h3>
              <p class="mt-3 flex-1 leading-relaxed text-encre/70 transition group-hover:text-white/75">
                {{ s.texte }}
              </p>

              <a href="#devis"
                class="mt-7 inline-flex items-center gap-2 font-semibold text-marine transition group-hover:text-citron">
                Obtenir un devis
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                  stroke-linecap="round" stroke-linejoin="round"
                  class="h-5 w-5 transition group-hover:translate-x-1">
                  <path d="M5 12h13M13 6l6 6-6 6" />
                </svg>
              </a>

              <span
                class="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-100 bg-citron transition duration-300 md:scale-x-0 md:group-hover:scale-x-100"></span>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Services {
  services = [
    {
      titre: 'Nettoyage de bureaux',
      texte: 'Un cadre de travail net et sain pour vos équipes, avec un entretien régulier ou ponctuel.',
      icone: [
        'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z',
        'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2',
        'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2',
        'M10 6h4', 'M10 10h4', 'M10 14h4', 'M10 18h4',
      ],
    },
    {
      titre: 'Nettoyage de maison et appartement',
      texte: 'Un intérieur propre et accueillant, du ménage courant au grand nettoyage.',
      icone: [
        'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8',
        'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
      ],
    },
    {
      titre: 'Entretien après chantier',
      texte: 'Poussières, résidus et traces disparaissent : vos locaux sont prêts à être utilisés.',
      icone: [
        'M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5',
        'M14 6a6 6 0 0 1 6 6v3',
        'M4 15v-3a6 6 0 0 1 6-6',
        'M3 15h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z',
      ],
    },
    {
      titre: 'Nettoyage de canapé et moquette',
      texte: 'Taches, odeurs et saletés incrustées s’en vont, vos textiles retrouvent leur éclat.',
      icone: [
        'M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3',
        'M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z',
        'M4 18v2', 'M20 18v2',
      ],
    },
  ];
}