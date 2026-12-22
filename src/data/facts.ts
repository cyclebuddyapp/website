// ONE source of truth for verified facts about CycleBuddy.
// Used by /facts (all languages) and, later, llms.txt and JSON-LD, so they can never disagree.
// When a fact changes: edit it here, update FACTS_VERIFIED, rebuild.
// Items marked CONFIRM need Brady's confirmation before launch.
import type { Lang } from '../i18n/utils';

export const FACTS_VERIFIED = '2026-12-22';

/** Structured values used for machine-readable outputs (JSON-LD, llms.txt). */
export const PRODUCT = {
  name: 'CycleBuddy',
  platforms: ['iOS', 'Android'],
  appLanguages: ['en', 'es'], // French: coming soon
  websiteLanguages: ['en', 'es', 'fr'],
  launch: 'December 2026 (version 2.0)',
  status: 'live' as 'coming-soon' | 'live',
  email: 'hello@cyclebuddy.ca',
  location: 'Ontario, Canada',
  founder: 'Brady',
};

export interface Fact { id: string; topic: string; answer: string }

export const FACTS: Record<Lang, Fact[]> = {
  en: [
    { id: 'what', topic: 'What it is', answer: 'A private period and mood tracking app. Free menstrual health education and a small, private AI that runs on your phone are coming next.' },
    { id: 'who', topic: 'Who it’s for', answer: 'Anyone who wants to understand their menstrual cycle without giving up their privacy. A free teen version and classroom materials are planned.' },
    { id: 'platforms', topic: 'Platforms', answer: 'iOS and Android, including affordable Android phones.' },
    { id: 'languages', topic: 'Languages', answer: 'English and Spanish. French is coming soon. This website is available in English, Spanish and French.' },
    { id: 'education', topic: 'Education', answer: 'Coming next. The menstrual health education will always be free, for everyone.' },
    { id: 'data', topic: 'Where your data is stored', answer: 'On your phone, encrypted. No account is needed to track. You can turn on an optional encrypted cloud backup that only you can unlock.' },
    { id: 'ai', topic: 'AI', answer: 'In development: a small model built only for menstrual health. It will run on your phone, even offline. No big-tech AI is involved.' },
    { id: 'selling', topic: 'Selling data', answer: 'CycleBuddy does not sell your data.' },
    { id: 'research', topic: 'Research', answer: 'Coming soon. Opt-in only, one study at a time. Data is anonymized before it leaves your phone, and you can stop anytime.' },
    { id: 'open', topic: 'Open source', answer: 'Coming soon. We will publish the code so anyone can check it.' },
    { id: 'launch', topic: 'Launch', answer: 'Available now: CycleBuddy 2.0 is on the App Store and Google Play (December 2026). On Google Play it is listed as “CycleBuddyApp: Period Tracker”. It is free.' },
    { id: 'company', topic: 'Company', answer: 'CycleBuddy, based in Ontario, Canada. Founder & CEO: Brady.' },
    { id: 'award', topic: 'Recognition', answer: '1st place, Stellar track, EasyA × Consensus Hackathon, Toronto, 2025.' },
    { id: 'contact', topic: 'Contact', answer: 'hello@cyclebuddy.ca' },
    { id: 'site', topic: 'This website', answer: 'No cookies, no analytics, no trackers.' },
  ],
  es: [
    { id: 'what', topic: 'Qué es', answer: 'Una app privada para registrar tu periodo y tus emociones. Muy pronto: educación gratuita sobre salud menstrual y una IA pequeña y privada que funciona en tu teléfono.' },
    { id: 'who', topic: 'Para quién es', answer: 'Para cualquier persona que quiera entender su ciclo menstrual sin renunciar a su privacidad. Hay planes para una versión gratuita para adolescentes y materiales para el aula.' },
    { id: 'platforms', topic: 'Plataformas', answer: 'iOS y Android, incluidos teléfonos Android económicos.' },
    { id: 'languages', topic: 'Idiomas', answer: 'Español e inglés. Pronto en francés. Este sitio web está en español, inglés y francés.' },
    { id: 'education', topic: 'Educación', answer: 'Muy pronto. La educación sobre salud menstrual será siempre gratuita, para todo el mundo.' },
    { id: 'data', topic: 'Dónde se guardan tus datos', answer: 'En tu teléfono, cifrados. No necesitas una cuenta para registrar tu ciclo. Puedes activar un respaldo cifrado en la nube que solo tú puedes abrir.' },
    { id: 'ai', topic: 'IA', answer: 'En desarrollo: un modelo pequeño hecho solo para la salud menstrual. Funcionará en tu teléfono, incluso sin internet. No interviene ninguna IA de las grandes tecnológicas.' },
    { id: 'selling', topic: 'Venta de datos', answer: 'CycleBuddy no vende tus datos.' },
    { id: 'research', topic: 'Investigación', answer: 'Muy pronto. Solo si tú lo eliges, un estudio a la vez. Los datos se anonimizan antes de salir de tu teléfono, y puedes dejar de participar cuando quieras.' },
    { id: 'open', topic: 'Código abierto', answer: 'Muy pronto. Publicaremos el código para que cualquiera pueda revisarlo.' },
    { id: 'launch', topic: 'Lanzamiento', answer: 'Ya disponible: CycleBuddy 2.0 está en la App Store y en Google Play (diciembre de 2026). En Google Play aparece como “CycleBuddyApp: Ciclo Menstrual”. Es gratis.' },
    { id: 'company', topic: 'Empresa', answer: 'CycleBuddy, con sede en Ontario, Canadá. Founder & CEO: Brady.' },
    { id: 'award', topic: 'Reconocimientos', answer: '1.er lugar, categoría Stellar, Hackathon EasyA × Consensus, Toronto, 2025.' },
    { id: 'contact', topic: 'Contacto', answer: 'hello@cyclebuddy.ca' },
    { id: 'site', topic: 'Este sitio web', answer: 'Sin cookies, sin analíticas, sin rastreadores.' },
  ],
  fr: [
    { id: 'what', topic: 'Ce que c’est', answer: 'Une appli confidentielle pour suivre tes règles et tes émotions. À venir : une éducation gratuite sur la santé menstruelle et une petite IA privée qui fonctionne sur ton téléphone.' },
    { id: 'who', topic: 'Pour qui', answer: 'Pour toute personne qui veut comprendre son cycle menstruel sans renoncer à sa vie privée. Une version gratuite pour les ados et du matériel pédagogique sont prévus.' },
    { id: 'platforms', topic: 'Plateformes', answer: 'iOS et Android, y compris les téléphones Android abordables.' },
    { id: 'languages', topic: 'Langues', answer: 'Anglais et espagnol. Le français arrive bientôt. Ce site est offert en anglais, en espagnol et en français.' },
    { id: 'education', topic: 'Éducation', answer: 'À venir. L’éducation sur la santé menstruelle sera toujours gratuite, pour toutes.' },
    { id: 'data', topic: 'Où sont stockées tes données', answer: 'Sur ton téléphone, chiffrées. Aucun compte n’est nécessaire pour suivre ton cycle. Tu peux activer une sauvegarde chiffrée dans le nuage que toi seule peux déverrouiller.' },
    { id: 'ai', topic: 'IA', answer: 'En développement : un petit modèle conçu uniquement pour la santé menstruelle. Il fonctionnera sur ton téléphone, même sans connexion. Aucune IA des géants du numérique n’intervient.' },
    { id: 'selling', topic: 'Vente de données', answer: 'CycleBuddy ne vend pas tes données.' },
    { id: 'research', topic: 'Recherche', answer: 'Bientôt. Uniquement si tu le choisis, une étude à la fois. Les données sont anonymisées avant de quitter ton téléphone, et tu peux arrêter quand tu veux.' },
    { id: 'open', topic: 'Code source ouvert', answer: 'Bientôt. Nous publierons le code pour que tout le monde puisse l’examiner.' },
    { id: 'launch', topic: 'Lancement', answer: 'Disponible maintenant : CycleBuddy 2.0 est sur l’App Store et Google Play (décembre 2026). Sur Google Play, elle s’appelle “CycleBuddyApp: Period Tracker”. Elle est gratuite.' },
    { id: 'company', topic: 'Entreprise', answer: 'CycleBuddy, établie en Ontario, au Canada. Founder & CEO : Brady.' },
    { id: 'award', topic: 'Distinctions', answer: '1re place, volet Stellar, Hackathon EasyA × Consensus, Toronto, 2025.' },
    { id: 'contact', topic: 'Contact', answer: 'hello@cyclebuddy.ca' },
    { id: 'site', topic: 'Ce site Web', answer: 'Ni témoins (cookies), ni outils d’analyse, ni traceurs.' },
  ],
};
