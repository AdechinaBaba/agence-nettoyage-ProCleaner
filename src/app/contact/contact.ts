import { Component } from '@angular/core';
import { LIEN_APPEL, NUMERO_AFFICHE, NUMERO_INTERNATIONAL, lienWhatsapp } from '../contact-info';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" class="scroll-mt-4 bg-givre px-3 py-16 md:px-8 md:py-24">
      <div class="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-marine px-5 py-14 md:rounded-[3rem] md:px-14 md:py-20">
        <div class="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-azur/30 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-citron/10 blur-3xl"></div>

        <div class="relative grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p class="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-citron md:text-sm">
              <span class="h-px w-8 shrink-0 bg-citron md:w-10"></span>
              Contact et devis
            </p>
            <h2 class="mt-5 font-titre text-4xl font-bold leading-[1.1] text-white md:text-5xl">
              Parlons de <span class="text-citron">votre projet</span>
            </h2>
            <p class="mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Remplissez le formulaire : votre demande s’ouvre directement dans WhatsApp, prête à nous être envoyée.
            </p>

            <div class="mt-10 space-y-4">
              <a [href]="whatsapp" target="_blank" rel="noopener"
                class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-citron/60 hover:bg-white/10">
                <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-citron text-marine">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  </svg>
                </span>
                <span>
                  <span class="block text-sm text-white/60">WhatsApp</span>
                  <span class="block font-titre text-lg font-bold text-white">{{ numero }}</span>
                </span>
              </a>

              <a [href]="appel"
                class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-citron/60 hover:bg-white/10">
                <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-citron">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                </span>
                <span>
                  <span class="block text-sm text-white/60">Appel direct</span>
                  <span class="block font-titre text-lg font-bold text-white">{{ numero }}</span>
                </span>
              </a>
            </div>
          </div>

          <div id="devis" class="scroll-mt-24 rounded-3xl bg-white p-6 shadow-2xl md:p-9">
            <h3 class="font-titre text-2xl font-bold text-marine">Demander un devis</h3>
            <p class="mt-1 text-sm text-encre/60">Tous les champs marqués d’un * sont obligatoires.</p>

            <form class="mt-6 space-y-5" (submit)="envoyer($event, nom.value, type.value, lieu.value, date.value, precisions.value)">
              <div>
                <label for="nom" class="mb-2 block text-sm font-semibold text-marine">Nom *</label>
                <input #nom id="nom" name="nom" type="text" required autocomplete="name" placeholder="Votre nom"
                  class="w-full rounded-xl border border-marine/15 bg-givre px-4 py-3.5 text-base text-encre placeholder:text-encre/40 focus:border-azur focus:outline-none focus:ring-4 focus:ring-azur/15" />
              </div>

              <div>
                <label for="type" class="mb-2 block text-sm font-semibold text-marine">Type de nettoyage *</label>
                <div class="relative">
                  <select #type id="type" name="type" required
                    class="w-full appearance-none rounded-xl border border-marine/15 bg-givre px-4 py-3.5 pr-11 text-base text-encre focus:border-azur focus:outline-none focus:ring-4 focus:ring-azur/15">
                    <option value="" disabled selected>Choisir une prestation</option>
                    @for (t of types; track t) {
                      <option [value]="t">{{ t }}</option>
                    }
                  </select>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                    stroke-linecap="round" stroke-linejoin="round"
                    class="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-marine">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div class="grid gap-5 sm:grid-cols-2">
                <div>
                  <label for="lieu" class="mb-2 block text-sm font-semibold text-marine">Localisation *</label>
                  <input #lieu id="lieu" name="lieu" type="text" required autocomplete="address-level2" placeholder="Quartier, ville"
                    class="w-full rounded-xl border border-marine/15 bg-givre px-4 py-3.5 text-base text-encre placeholder:text-encre/40 focus:border-azur focus:outline-none focus:ring-4 focus:ring-azur/15" />
                </div>
                <div>
                  <label for="date" class="mb-2 block text-sm font-semibold text-marine">Date souhaitée *</label>
                  <input #date id="date" name="date" type="date" required [min]="aujourdhui"
                    class="w-full rounded-xl border border-marine/15 bg-givre px-4 py-3.5 text-base text-encre focus:border-azur focus:outline-none focus:ring-4 focus:ring-azur/15" />
                </div>
              </div>

              <div>
                <label for="precisions" class="mb-2 block text-sm font-semibold text-marine">Précisions (facultatif)</label>
                <textarea #precisions id="precisions" name="precisions" rows="3"
                  placeholder="Surface, étage, besoins particuliers…"
                  class="w-full resize-none rounded-xl border border-marine/15 bg-givre px-4 py-3.5 text-base text-encre placeholder:text-encre/40 focus:border-azur focus:outline-none focus:ring-4 focus:ring-azur/15"></textarea>
              </div>

              <button type="submit"
                class="flex w-full items-center justify-center gap-3 rounded-full bg-citron px-6 py-4 text-lg font-bold text-marine transition hover:bg-marine hover:text-white">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25"
                  stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                Envoyer sur WhatsApp
              </button>
              <p class="text-center text-xs text-encre/50">WhatsApp s’ouvrira avec votre message prêt à envoyer.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  numero = NUMERO_AFFICHE;
  appel = LIEN_APPEL;
  whatsapp = lienWhatsapp('Bonjour, j’ai une question.');
  aujourdhui = new Date().toISOString().slice(0, 10);

  types = [
    'Nettoyage de bureaux',
    'Nettoyage de maison ou appartement',
    'Entretien après chantier',
    'Nettoyage de canapé ou moquette',
    'Autre',
  ];

  envoyer(event: Event, nom: string, type: string, lieu: string, date: string, precisions: string) {
    event.preventDefault();

    const dateFr = date.split('-').reverse().join('/');
    const lignes = [
      'Bonjour, je souhaite un devis.',
      `- Nom : ${nom.trim()}`,
      `- Type de nettoyage : ${type}`,
      `- Localisation : ${lieu.trim()}`,
      `- Date souhaitée : ${dateFr}`,
    ];
    if (precisions.trim()) lignes.push(`- Précisions : ${precisions.trim()}`);

    const lien = `https://wa.me/${NUMERO_INTERNATIONAL}?text=${encodeURIComponent(lignes.join('\n'))}`;
    window.open(lien, '_blank', 'noopener');
  }
}