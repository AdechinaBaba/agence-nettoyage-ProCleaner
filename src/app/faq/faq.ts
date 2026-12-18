import { Component, signal } from '@angular/core';
import { lienWhatsapp } from '../contact-info';

@Component({
  selector: 'app-faq',
  template: `
    <section id="faq" class="scroll-mt-4 bg-white px-5 py-20 md:px-12 md:py-28">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div class="lg:sticky lg:top-24 lg:self-start">
          <p class="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-azur md:text-sm">
            <span class="h-px w-8 shrink-0 bg-azur md:w-10"></span>
            FAQ
          </p>
          <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-marine md:text-5xl">
            Vos questions, <span class="text-azur">nos réponses</span>
          </h2>
          <p class="mt-5 text-base leading-relaxed text-encre/70 md:text-lg">
            L’essentiel à savoir avant de nous confier vos espaces.
          </p>

          <div class="mt-8 rounded-3xl bg-marine p-6 md:p-7">
            <p class="font-titre text-xl font-bold text-white">Une autre question ?</p>
            <p class="mt-2 text-white/70">Notre équipe vous répond directement.</p>
            <a [href]="whatsapp" target="_blank" rel="noopener"
              class="mt-5 inline-flex items-center gap-2 rounded-full bg-citron px-6 py-3 font-bold text-marine transition hover:bg-white">
              Écrire sur WhatsApp
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75"
                stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div class="space-y-3 md:space-y-4">
          @for (q of questions; track q.question; let i = $index) {
            <div class="rounded-2xl border bg-givre transition duration-300"
              [class]="ouvert() === i ? 'border-azur/40 shadow-lg' : 'border-marine/10'">
              <h3>
                <button type="button" (click)="basculer(i)" [attr.aria-expanded]="ouvert() === i"
                  [attr.aria-controls]="'faq-' + i"
                  class="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6">
                  <span class="font-titre text-lg font-bold leading-snug text-marine md:text-xl">{{ q.question }}</span>
                  <span aria-hidden="true"
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300"
                    [class]="ouvert() === i ? 'rotate-45 bg-citron text-marine' : 'bg-marine/10 text-marine'">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                      stroke-linecap="round" class="h-5 w-5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div [id]="'faq-' + i" role="region"
                class="grid transition-[grid-template-rows] duration-300 ease-out"
                [class]="ouvert() === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
                <div class="overflow-hidden">
                  <p class="px-5 pb-6 leading-relaxed text-encre/70 md:px-6">{{ q.reponse }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  ouvert = signal<number | null>(0);
  whatsapp = lienWhatsapp('Bonjour, j’ai une question.');

  basculer(i: number) {
    this.ouvert.set(this.ouvert() === i ? null : i);
  }

  questions = [
    {
      question: 'Comment obtenir un devis ?',
      reponse:
        'Contactez-nous par WhatsApp ou par appel en précisant le type de nettoyage, la localisation et la date souhaitée. Nous vous répondons avec une offre claire et détaillée.',
    },
    {
      question: 'Intervenez-vous pour les particuliers et les entreprises ?',
      reponse:
        'Oui. Nous nous occupons des maisons et appartements comme des bureaux et locaux professionnels, de façon ponctuelle ou régulière.',
    },
    {
      question: 'Quels produits et quel matériel utilisez-vous ?',
      reponse:
        'Nous utilisons du matériel professionnel et des produits adaptés à chaque surface et à chaque type de salissure.',
    },
    {
      question: 'Dois-je être présent pendant l’intervention ?',
      reponse:
        'Pas nécessairement. Nous convenons ensemble des modalités d’accès et d’intervention qui vous conviennent le mieux.',
    },
    {
      question: 'Sous quel délai pouvez-vous intervenir ?',
      reponse:
        'Cela dépend de notre planning et de l’ampleur de la prestation. Indiquez-nous votre date souhaitée et nous ferons au mieux pour vous répondre rapidement.',
    },
  ];
}