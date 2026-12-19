// Coordonnées uniques de l'agence : modifie ici, tout le site suit.
export const NUMERO_INTERNATIONAL = '2290166834240'; // indicatif pays (229) + numéro à 10 chiffres
export const NUMERO_AFFICHE = '01 66 83 42 40';

export const MESSAGE_DEVIS =
  'Bonjour, je souhaite un devis.\n- Type de nettoyage : \n- Localisation : \n- Date souhaitée : ';

export function lienWhatsapp(message: string = MESSAGE_DEVIS): string {
  return `https://wa.me/${NUMERO_INTERNATIONAL}?text=${encodeURIComponent(message)}`;
}

export const LIEN_APPEL = `tel:+${NUMERO_INTERNATIONAL}`;

// Lien vers la fiche Google Maps de l'agence (laisse vide pour masquer le bouton « Voir tous les avis »)
export const LIEN_GOOGLE_MAPS = 'https://maps.app.goo.gl/thrxps4HRKE6BESd9';