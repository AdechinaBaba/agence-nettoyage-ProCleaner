import { Component } from '@angular/core';

@Component({
  selector: 'app-process',
  template: `
    <section id="processus" class="scroll-mt-4 bg-givre px-5 py-20 md:px-12 md:py-28">
      <div class="mx-auto max-w-5xl">
        <div class="mx-auto max-w-2xl text-center">
          <p class="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-azur md:text-sm">
            <span class="h-px w-8 shrink-0 bg-azur md:w-10"></span>
            Le processus
            <span class="h-px w-8 shrink-0 bg-azur md:w-10"></span>
          </p>
          <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-marine md:text-5xl">
            Simple, clair, <span class="text-azur">en trois étapes</span>
          </h2>
          <p class="mt-5 text-base leading-relaxed text-encre/70 md:text-lg">
            Notre façon de travailler. De votre demande à l’espace impeccable, tout est pensé pour vous faire gagner du temps.
          </p>
        </div>

        <!-- Icône centrale + liaisons animées (ordinateur) -->
        <div class="mt-14 hidden flex-col items-center lg:flex" aria-hidden="true">
          <div class="relative">
            <span class="absolute inset-0 animate-ping rounded-full bg-citron/40 motion-reduce:hidden"></span>
            <div class="relative flex h-20 w-20 items-center justify-center rounded-full bg-marine text-citron shadow-xl ring-8 ring-marine/5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
                stroke-linejoin="round" class="h-9 w-9">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                <path d="M20 3v4M22 5h-4M4 17v2M5 18H3" />
              </svg>
            </div>
          </div>

          <svg viewBox="0 0 1000 140" class="block h-auto w-full overflow-visible">
            <g fill="none" class="stroke-azur/25" stroke-width="2" stroke-linecap="round">
              <path d="M500 0 C500 80 159 60 159 140" />
              <path d="M500 0 V140" />
              <path d="M500 0 C500 80 841 60 841 140" />
            </g>

            <g class="motion-reduce:hidden">
              @for (p of chemins; track p.d) {
                @for (delai of ['0s', '1.4s']; track delai) {
                  <circle r="9" class="fill-citron/50">
                    <animateMotion dur="2.8s" repeatCount="indefinite" [attr.begin]="delai" [attr.path]="p.d" />
                  </circle>
                  <circle r="4.5" class="fill-azur">
                    <animateMotion dur="2.8s" repeatCount="indefinite" [attr.begin]="delai" [attr.path]="p.d" />
                  </circle>
                }
              }
            </g>

            <circle cx="159" cy="140" r="6" class="fill-citron stroke-marine" stroke-width="2" />
            <circle cx="500" cy="140" r="6" class="fill-citron stroke-marine" stroke-width="2" />
            <circle cx="841" cy="140" r="6" class="fill-citron stroke-marine" stroke-width="2" />
          </svg>
        </div>

        <!-- Étapes : colonne avec ligne (mobile) / trois cartes (ordinateur) -->
        <ol class="relative mt-12 flex flex-col gap-8 lg:mt-0 lg:grid lg:grid-cols-3 lg:gap-x-[2.4%] lg:gap-y-0">
          <span aria-hidden="true"
            class="absolute bottom-7 left-7 top-7 w-px -translate-x-1/2 bg-linear-to-b from-azur/60 to-marine/10 lg:hidden"></span>

          @for (e of etapes; track e.num) {
            <li class="flex gap-4 lg:block">
              <span aria-hidden="true"
                class="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-marine/15 bg-white font-titre text-xl font-bold text-marine shadow-sm lg:hidden">
                {{ e.num }}
              </span>

              <div class="h-full flex-1 rounded-3xl border border-marine/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8">
                <p class="text-xs font-bold uppercase tracking-[0.2em] text-azur">Étape {{ e.num }}</p>
                <h3 class="mt-3 font-titre text-2xl font-bold leading-tight text-marine">{{ e.titre }}</h3>
                <p class="mt-3 leading-relaxed text-encre/70">{{ e.texte }}</p>

                @if (e.liste) {
                  <ul class="mt-4 space-y-2.5">
                    @for (item of e.liste; track item) {
                      <li class="flex items-center gap-3 font-semibold text-marine">
                        <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-citron text-marine">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
                            stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true">
                            <path d="m5 12 5 5L20 7" />
                          </svg>
                        </span>
                        {{ item }}
                      </li>
                    }
                  </ul>
                }
                @if (e.fin) {
                  <p class="mt-4 leading-relaxed text-encre/70">{{ e.fin }}</p>
                }

                @if (e.liste) {
                  <div class="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                    <a [href]="lienWhatsapp" target="_blank" rel="noopener"
                      class="inline-flex items-center justify-center gap-2 rounded-full bg-marine px-5 py-3 font-bold text-white transition hover:bg-azur">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 text-citron">
                        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                      </svg>
                      WhatsApp
                    </a>
                    <a [href]="lienAppel"
                      class="inline-flex items-center justify-center gap-2 rounded-full border border-marine/20 px-5 py-3 font-bold text-marine transition hover:border-marine hover:bg-marine/5">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
                        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                      </svg>
                      Appeler
                    </a>
                  </div>
                }
              </div>
            </li>
          }
        </ol>

        <div class="mt-12 text-center">
          <a href="#devis"
            class="inline-flex items-center gap-2 rounded-full bg-marine px-7 py-4 text-lg font-bold text-white transition hover:bg-azur">
            Demander mon devis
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
export class Process {
  // Indicatif pays (229) + numéro à 10 chiffres : à modifier ici si besoin
  private numero = '2290166834240';
  private message =
    'Bonjour, je souhaite un devis.\n- Type de nettoyage : \n- Localisation : \n- Date souhaitée : ';
  lienWhatsapp = `https://wa.me/${this.numero}?text=${encodeURIComponent(this.message)}`;
  lienAppel = `tel:+${this.numero}`;

  chemins = [
    { d: 'M500 0 C500 80 159 60 159 140' },
    { d: 'M500 0 V140' },
    { d: 'M500 0 C500 80 841 60 841 140' },
  ];

  etapes: { num: string; titre: string; texte: string; liste?: string[]; fin?: string }[] = [
    {
      num: '01',
      titre: 'Demander un devis',
      texte: 'Contactez-nous par WhatsApp ou par appel en nous indiquant :',
      liste: ['Le type de nettoyage', 'La localisation', 'La date souhaitée'],
      fin: 'Cela nous suffit pour préparer une proposition adaptée.',
    },
    {
      num: '02',
      titre: 'Recevoir une offre',
      texte: 'Nous étudions votre demande et vous envoyons une offre claire et détaillée. Vous validez quand vous êtes prêt.',
    },
    {
      num: '03',
      titre: 'Notre travail d’équipe',
      texte: 'Notre équipe intervient à la date convenue, avec le matériel adapté. Chaque détail est vérifié avant de vous laisser un espace impeccable.',
    },
  ];
}