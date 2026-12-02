// Site copy in every supported language. English is the default.
// The README terminal card and proper names stay the same in all languages on purpose.

export const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'fr', label: 'FR', name: 'Français' },
]

export const DEFAULT_LANG = 'en'

export const ui = {
  en: {
    language: 'Language',
    pronouns: 'he/him',
    bio: 'Computer Science and Technology student at ITESM.',
    location: 'Zapopan, Jalisco, Mexico',
    projects: 'Projects',
    public: 'Public',
    liveDemo: 'Live demo',
    allRepos: 'See all repositories on GitHub →',
    findMe: 'Find me online',
    resume: 'Resume',
    email: 'Email',
    contactTitle: 'Or send me a message',
    namePh: 'Your name',
    emailPh: 'Your email',
    subjectPh: 'Subject',
    messagePh: 'Your message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Message sent',
    sendError: "Couldn't send your message. Try again later.",
  },
  es: {
    language: 'Idioma',
    pronouns: 'él',
    bio: 'Estudiante de Ciencias Computacionales y Tecnología en el ITESM.',
    location: 'Zapopan, Jalisco, México',
    projects: 'Proyectos',
    public: 'Público',
    liveDemo: 'Demo en vivo',
    allRepos: 'Ver todos los repositorios en GitHub →',
    findMe: 'Encuéntrame en línea',
    resume: 'CV',
    email: 'Correo',
    contactTitle: 'O mándame un mensaje',
    namePh: 'Tu nombre',
    emailPh: 'Tu correo',
    subjectPh: 'Asunto',
    messagePh: 'Tu mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    sent: 'Mensaje enviado',
    sendError: 'No se pudo enviar tu mensaje. Inténtalo más tarde.',
  },
  fr: {
    language: 'Langue',
    pronouns: 'il/lui',
    bio: "Étudiant en informatique et technologie à l'ITESM.",
    location: 'Zapopan, Jalisco, Mexique',
    projects: 'Projets',
    public: 'Public',
    liveDemo: 'Démo en ligne',
    allRepos: 'Voir tous les dépôts sur GitHub →',
    findMe: 'Retrouvez-moi en ligne',
    resume: 'CV',
    email: 'E-mail',
    contactTitle: 'Ou envoyez-moi un message',
    namePh: 'Votre nom',
    emailPh: 'Votre e-mail',
    subjectPh: 'Objet',
    messagePh: 'Votre message',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    sent: 'Message envoyé',
    sendError: "Impossible d'envoyer votre message. Réessayez plus tard.",
  },
}

// Remembered choice, falling back to English. Storage can be unavailable (private mode).
export function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (LANGS.some((l) => l.code === saved)) return saved
  } catch {
    // ignore
  }
  return DEFAULT_LANG
}

export function saveLang(code) {
  try {
    localStorage.setItem('lang', code)
  } catch {
    // ignore
  }
}
