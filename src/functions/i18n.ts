import { useLocation, useNavigate, type NavigateOptions, type To } from "react-router";

export type Locale = "nl" | "en";

export const LOCALES: readonly Locale[] = ["nl", "en"] as const;
export const DEFAULT_LOCALE: Locale = "nl";

export function detectLocale(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "nl";
}

export function useLocale(): Locale {
  return detectLocale(useLocation().pathname);
}

export function withLocale(path: string, locale: Locale): string {
  if (locale === "nl") return path;
  if (path === "/") return "/en";
  if (path.startsWith("/")) return "/en" + path;
  return path;
}

export function stripLocale(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "nl" ? "en" : "nl";
}

export function swapLocaleInPath(pathname: string, target: Locale): string {
  return withLocale(stripLocale(pathname), target);
}

export type Translations<T> = Record<Locale, T>;

export function useT<T>(entry: Translations<T>): T {
  return entry[useLocale()];
}

export function t<T>(entry: Translations<T>, locale: Locale): T {
  return entry[locale];
}

export function useContent<T>(nl: T, en: T): T {
  return useLocale() === "en" ? en : nl;
}

/**
 * Locale-aware navigate. Absolute paths (`/foo`) get the `/en` prefix on the
 * English locale; everything else (relative paths, numeric delta, non-string
 * `To` objects) passes through unchanged.
 */
export function useLocaleNavigate() {
  const navigate = useNavigate();
  const locale = useLocale();
  return (to: To | number, options?: NavigateOptions) => {
    if (typeof to === "number") {
      navigate(to);
      return;
    }
    if (typeof to === "string") {
      navigate(withLocale(to, locale), options);
      return;
    }
    navigate(to, options);
  };
}

export const htmlStrings: Translations<{
  lang: string;
  title: string;
  description: string;
}> = {
  nl: {
    lang: "nl",
    title: "D.S.A.V. Dodeka - Delftse Studenten Atletiekvereniging",
    description:
      "D.S.A.V. Dodeka is dé studenten atletiekvereniging van Delft. Bij Dodeka kan je alle atletiekonderdelen, op elk niveau trainen. Daarnaast doen we mee aan wedstrijden en hebben we vaak gezellige borrels en leuke activiteiten.",
  },
  en: {
    lang: "en",
    title: "D.S.A.V. Dodeka - Delft Student Athletics Association",
    description:
      "D.S.A.V. Dodeka is the student athletics association of Delft. At Dodeka you can train every athletics discipline at every level. We also compete in meets and regularly host social drinks and fun activities.",
  },
};

export const notFoundStrings: Translations<{
  subtitle: string;
  message: string;
  home: string;
}> = {
  nl: {
    subtitle: "Pagina niet gevonden",
    message: "De pagina die je zoekt bestaat niet of is verplaatst.",
    home: "Terug naar home",
  },
  en: {
    subtitle: "Page not found",
    message: "The page you are looking for does not exist or has been moved.",
    home: "Back to home",
  },
};

export const navStrings: Translations<{
  home: string;
  owee: string;
  nieuws: string;
  spike: string;
  nieuwsItself: string;
  vereniging: string;
  verenigingInfo: string;
  bestuur: string;
  commissies: string;
  gezelligheid: string;
  eregalerij: string;
  arnold: string;
  old: string;
  reglementen: string;
  trainingen: string;
  trainingenItself: string;
  trainers: string;
  trainersGezocht: string;
  sprint: string;
  wedstrijden: string;
  eigenWedstrijden: string;
  hoogtepunten: string;
  records: string;
  wordLid: string;
  contact: string;
  contactinfo: string;
  samenwerking: string;
  vcp: string;
  donateurs: string;
  leden: string;
  ledenpagina: string;
  verjaardagen: string;
  hordes: string;
}> = {
  nl: {
    home: "Home",
    owee: "OWee",
    nieuws: "Nieuws",
    spike: "De Spike",
    nieuwsItself: "Nieuws",
    vereniging: "Vereniging",
    verenigingInfo: "Informatie",
    bestuur: "Bestuur",
    commissies: "Commissies",
    gezelligheid: "Gezelligheid",
    eregalerij: "Eregalerij",
    arnold: "Arnold",
    old: "OLD",
    reglementen: "Reglementen",
    trainingen: "Trainingen",
    trainingenItself: "Trainingen",
    trainers: "Trainers",
    trainersGezocht: "Trainers gezocht",
    sprint: "Sprint",
    wedstrijden: "Wedstrijden",
    eigenWedstrijden: "Eigen wedstrijden",
    hoogtepunten: "Hoogtepunten",
    records: "Records",
    wordLid: "Word lid!",
    contact: "Contact",
    contactinfo: "Contactinformatie",
    samenwerking: "Samenwerking",
    vcp: "VCP",
    donateurs: "Donateurs",
    leden: "Leden",
    ledenpagina: "Ledenpagina",
    verjaardagen: "Verjaardagen",
    hordes: "Hordes",
  },
  en: {
    home: "Home",
    owee: "OWee",
    nieuws: "News",
    spike: "The Spike",
    nieuwsItself: "News",
    vereniging: "Association",
    verenigingInfo: "Information",
    bestuur: "Board",
    commissies: "Committees",
    gezelligheid: "Socials",
    eregalerij: "Hall of Fame",
    arnold: "Arnold",
    old: "OLD",
    reglementen: "Regulations",
    trainingen: "Training",
    trainingenItself: "Training",
    trainers: "Coaches",
    trainersGezocht: "Coaches wanted",
    sprint: "Sprint",
    wedstrijden: "Meets",
    eigenWedstrijden: "Our meets",
    hoogtepunten: "Highlights",
    records: "Records",
    wordLid: "Join us!",
    contact: "Contact",
    contactinfo: "Contact information",
    samenwerking: "Partnerships",
    vcp: "Confidential contacts",
    donateurs: "Donors",
    leden: "Members",
    ledenpagina: "Members page",
    verjaardagen: "Birthdays",
    hordes: "Hordes",
  },
};

export const homeStrings: Translations<{
  titleLine1: string;
  titleLine2: string;
  titleCta: string;
  nieuwsBand: string;
  nieuwsLink: string;
  trainingenBand: string;
  trainingenBody: string;
  trainingenCta: string;
  commissiesBand: string;
  commissiesIntro: string;
  commissiesLink: string;
  commissiesOutro: string;
  samenwerkingenBand: string;
  promoDate: string;
  promoTitle: string;
  promoSub: string;
}> = {
  nl: {
    titleLine1: "Dé Delftse Studenten",
    titleLine2: "Atletiek Vereniging!",
    titleCta: "Train 3x gratis mee!",
    nieuwsBand: "NIEUWS",
    nieuwsLink: "Lees meer",
    trainingenBand: "TRAININGEN",
    trainingenBody:
      "De trainingen van Dodeka vinden plaats op maandag van 18:15 tot 19:45, op woensdag van 18:15 tot 19:45 en op zaterdag van 10:15 tot 11:45 op de atletiekbaan in Delft. Alle atletiekonderdelen, van sprint tot de marathon en van speerwerpen tot polsstokhoogspringen kunnen bij ons beoefend worden. Er trainen bij ons zowel beginnende atleten als mensen die meedoen aan NK's, dus de trainingen zijn geschikt voor elk niveau!",
    trainingenCta: "Lees meer!",
    commissiesBand: "GEZELLIGHEID",
    commissiesIntro:
      "Naast drie keer in de week sporten is er bij Dodeka ook meer dan genoeg tijd voor gezelligheid. Elke woensdag wordt na de training gezamenlijk gegeten en geborreld, en er worden vaak gezellige feestjes en andere activiteiten georganiseerd door onze vele commissies, waar je ook elk jaar deel van uit kunt maken. Ben je benieuwd naar welke commissies er nog meer op de vereniging bestaan, neem dan eens een kijkje op de ",
    commissiesLink: "commissiepagina",
    commissiesOutro: "!",
    samenwerkingenBand: "SAMENWERKINGEN",
    promoDate: "16–20 aug",
    promoTitle: "Wij zijn op de OWee!",
    promoSub: "Bekijk al onze activiteiten",
  },
  en: {
    titleLine1: "The Delft Student",
    titleLine2: "Athletics Association!",
    titleCta: "Try 3 free sessions!",
    nieuwsBand: "NEWS",
    nieuwsLink: "Read more",
    trainingenBand: "TRAINING",
    trainingenBody:
      "Dodeka trains on Monday from 18:15 to 19:45, on Wednesday from 18:15 to 19:45, and on Saturday from 10:15 to 11:45 at the athletics track in Delft. Every athletics discipline is available here, from sprinting to the marathon and from javelin to pole vault. We have everyone from first-time athletes to national-championship competitors, so the training sessions suit every level!",
    trainingenCta: "Read more!",
    commissiesBand: "SOCIALS",
    commissiesIntro:
      "Alongside training three times a week, there is plenty of time for socialising at Dodeka. Every Wednesday we eat and have drinks together after training, and our many committees often organise parties and other activities — and you can join any of them every year. Curious which committees are out there? Take a look at the ",
    commissiesLink: "committees page",
    commissiesOutro: "!",
    samenwerkingenBand: "PARTNERSHIPS",
    promoDate: "16–20 Aug",
    promoTitle: "We're at the OWee!",
    promoSub: "See all our activities",
  },
};

export const contactBarStrings: Translations<{
  contactHeading: string;
  emailLabel: string;
  locationLabel: string;
  faqLink: string;
  privacy: string;
  trainingDaysHeading: string;
  monday: string;
  wednesday: string;
  saturday: string;
  sponsorsHeading: string;
}> = {
  nl: {
    contactHeading: "Contactinformatie",
    emailLabel: "Email: ",
    locationLabel: "Trainingslocatie: ",
    faqLink: "F.A.Q.",
    privacy: "Privacyverklaring D.S.A.V. Dodeka",
    trainingDaysHeading: "Trainingsdagen",
    monday: "Maandag 18:15 - 19:45",
    wednesday: "Woensdag 18:15 - 19:45",
    saturday: "Zaterdag 10:15 - 11:45",
    sponsorsHeading: "Sponsors",
  },
  en: {
    contactHeading: "Contact information",
    emailLabel: "Email: ",
    locationLabel: "Training location: ",
    faqLink: "F.A.Q.",
    privacy: "Privacy statement D.S.A.V. Dodeka",
    trainingDaysHeading: "Training days",
    monday: "Monday 18:15 - 19:45",
    wednesday: "Wednesday 18:15 - 19:45",
    saturday: "Saturday 10:15 - 11:45",
    sponsorsHeading: "Sponsors",
  },
};

export const signupStrings: Translations<{
  pageTitle: string;
  heading: string;
  intro: string;
  emailLabel: string;
  emailPlaceholder: string;
  codeLabel: string;
  codePlaceholder: string;
  codeHint: string;
  continue: string;
  searching: string;
  noCodeReceived: string;
  contactBoardVia: string;
  loading: string;
  statusLoading: string;
  invalidLinkHeading: string;
  invalidLinkIntro: string;
  invalidLinkBody: string;
  errorHeading: string;
  errorIntro: string;
  errorBody: string;
  retry: string;
  pendingHeading: string;
  pendingBodyBefore: string;
  pendingBodyAfter: string;
  pendingQuestions: string;
  verificationFailedHeading: string;
  verificationFailedBody: string;
  verificationBeforeSend: string;
  verifying: string;
  verifyingBody: string;
  verificationSending: string;
  completeTitle: string;
  completeHeading: string;
  completeBody: string;
  toHome: string;
  expiredNotice: string;
  verifiedIntroBefore: string;
  verifiedIntroAfter: string;
  unverifiedIntroBefore: string;
  unverifiedIntroAfter: string;
  verificationCodeLabel: string;
  verificationCodePlaceholder: string;
  verificationCodeHint: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  passwordHint: string;
  confirmPasswordLabel: string;
  confirmPasswordPlaceholder: string;
  activatingBtn: string;
  activateBtn: string;
  load: string;
  fillBoth: string;
  notFoundMatch: string;
  noSignupToken: string;
  passwordsMismatch: string;
  passwordTooShort: string;
  couldNotResend: string;
  codeLoaded: string;
  noCodeFound: string;
}> = {
  nl: {
    pageTitle: "Account activeren",
    heading: "Account activeren",
    intro:
      "Voer je e-mailadres en de verificatiecode uit de e-mail in om je account te activeren.",
    emailLabel: "E-mailadres",
    emailPlaceholder: "je@email.nl",
    codeLabel: "Verificatiecode",
    codePlaceholder: "Code uit e-mail",
    codeHint: "De 8-cijferige code uit de bevestigingsmail",
    continue: "Doorgaan",
    searching: "Zoeken...",
    noCodeReceived: "Geen code ontvangen?",
    contactBoardVia: " Neem contact op met het bestuur via ",
    loading: "Even geduld...",
    statusLoading: "Je registratiestatus wordt opgehaald.",
    invalidLinkHeading: "Account activeren",
    invalidLinkIntro: "Ongeldige registratielink",
    invalidLinkBody:
      "Deze registratielink is ongeldig of verlopen. Neem contact op met het bestuur via ",
    errorHeading: "Account activeren",
    errorIntro: "Er ging iets mis",
    errorBody:
      "Er is een probleem met de verbinding. Probeer het later opnieuw of neem contact op met het bestuur.",
    retry: "Opnieuw proberen",
    pendingHeading: "Registratie in behandeling",
    pendingBodyBefore: "Je registratie voor ",
    pendingBodyAfter:
      " is ontvangen maar nog niet goedgekeurd door het bestuur. Je ontvangt een uitnodigingsmail zodra je bent geaccepteerd.",
    pendingQuestions: "Vragen? Neem contact op via ",
    verificationFailedHeading: "Verificatie-e-mail mislukt",
    verificationFailedBody:
      "Het versturen van de verificatie-e-mail is mislukt. Probeer het opnieuw of neem contact op met het bestuur.",
    verificationBeforeSend: "We sturen je een verificatie-e-mail naar ",
    verifying: "E-mail verifiëren...",
    verifyingBody: "Je e-mailadres wordt geverifieerd. Even geduld.",
    verificationSending: "We sturen je een verificatie-e-mail naar ",
    completeTitle: "Account geactiveerd",
    completeHeading: "Account geactiveerd!",
    completeBody:
      "Je account is succesvol geactiveerd. Je bent nu ingelogd en kunt gebruik maken van alle ledenfunctionaliteiten.",
    toHome: "Naar de homepagina",
    expiredNotice:
      "Je verificatielink was verlopen. Er is een nieuwe verificatie-e-mail verstuurd naar ",
    verifiedIntroBefore: "Je e-mailadres ",
    verifiedIntroAfter:
      " is geverifieerd. Kies een wachtwoord om je account te activeren.",
    unverifiedIntroBefore: "Voer de verificatiecode voor ",
    unverifiedIntroAfter:
      " in en kies een wachtwoord om je account te activeren.",
    verificationCodeLabel: "Verificatiecode",
    verificationCodePlaceholder: "Code uit e-mail",
    verificationCodeHint: "De 8-cijferige code uit de bevestigingsmail",
    passwordLabel: "Wachtwoord",
    passwordPlaceholder: "Kies een wachtwoord",
    passwordHint: "Minimaal 10 tekens",
    confirmPasswordLabel: "Bevestig wachtwoord",
    confirmPasswordPlaceholder: "Herhaal je wachtwoord",
    activatingBtn: "Bezig met activeren...",
    activateBtn: "Account activeren",
    load: "Load",
    fillBoth: "Vul zowel e-mail als code in",
    notFoundMatch: "Geen registratie gevonden met deze e-mail en code",
    noSignupToken: "No signup token available",
    passwordsMismatch: "Wachtwoorden komen niet overeen",
    passwordTooShort: "Wachtwoord moet minimaal 10 tekens lang zijn",
    couldNotResend:
      "Kon geen nieuwe verificatie-e-mail versturen. Neem contact op met het bestuur.",
    codeLoaded: "Code loaded",
    noCodeFound: "No code found (check if email was sent)",
  },
  en: {
    pageTitle: "Activate account",
    heading: "Activate account",
    intro:
      "Enter your email address and the verification code from the email to activate your account.",
    emailLabel: "Email address",
    emailPlaceholder: "you@email.com",
    codeLabel: "Verification code",
    codePlaceholder: "Code from email",
    codeHint: "The 8-digit code from the confirmation email",
    continue: "Continue",
    searching: "Searching...",
    noCodeReceived: "Didn't receive a code?",
    contactBoardVia: " Contact the board at ",
    loading: "One moment...",
    statusLoading: "We are fetching your registration status.",
    invalidLinkHeading: "Activate account",
    invalidLinkIntro: "Invalid registration link",
    invalidLinkBody:
      "This registration link is invalid or has expired. Contact the board at ",
    errorHeading: "Activate account",
    errorIntro: "Something went wrong",
    errorBody:
      "There is a connection problem. Please try again later or contact the board.",
    retry: "Try again",
    pendingHeading: "Registration pending",
    pendingBodyBefore: "Your registration for ",
    pendingBodyAfter:
      " has been received but has not yet been approved by the board. You will receive an invitation email once you are accepted.",
    pendingQuestions: "Questions? Contact us at ",
    verificationFailedHeading: "Verification email failed",
    verificationFailedBody:
      "Sending the verification email failed. Please try again or contact the board.",
    verificationBeforeSend: "We will send a verification email to ",
    verifying: "Verifying email...",
    verifyingBody: "Your email address is being verified. One moment.",
    verificationSending: "We will send a verification email to ",
    completeTitle: "Account activated",
    completeHeading: "Account activated!",
    completeBody:
      "Your account has been activated successfully. You are now logged in and can use all member features.",
    toHome: "Go to homepage",
    expiredNotice:
      "Your verification link had expired. A new verification email has been sent to ",
    verifiedIntroBefore: "Your email address ",
    verifiedIntroAfter:
      " has been verified. Choose a password to activate your account.",
    unverifiedIntroBefore: "Enter the verification code for ",
    unverifiedIntroAfter:
      " and choose a password to activate your account.",
    verificationCodeLabel: "Verification code",
    verificationCodePlaceholder: "Code from email",
    verificationCodeHint: "The 8-digit code from the confirmation email",
    passwordLabel: "Password",
    passwordPlaceholder: "Choose a password",
    passwordHint: "At least 10 characters",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Repeat your password",
    activatingBtn: "Activating...",
    activateBtn: "Activate account",
    load: "Load",
    fillBoth: "Fill in both email and code",
    notFoundMatch: "No registration found with this email and code",
    noSignupToken: "No signup token available",
    passwordsMismatch: "Passwords do not match",
    passwordTooShort: "Password must be at least 10 characters long",
    couldNotResend:
      "Could not send a new verification email. Contact the board.",
    codeLoaded: "Code loaded",
    noCodeFound: "No code found (check if email was sent)",
  },
};

export const registerStrings: Translations<{
  pageTitleForm: string;
  pageTitleDone: string;
  doneHeading: string;
  doneBody: string;
  doneHint: string;
  contactVia: string;
  somethingWrong: string;
  voltaLabel: string;
  voltaOn: string;
  voltaOff: string;
  language: string;
  firstName: string;
  nameInfix: string;
  lastName: string;
  initials: string;
  gender: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  email: string;
  phone: string;
  zipcode: string;
  city: string;
  address: string;
  houseNumber: string;
  dateOfBirth: string;
  membershipLabel: string;
  wedstrijdlid: string;
  recreantlid: string;
  gastlid: string;
  directDebitConsent: string;
  nonDutchBanksHint: string;
  iban: string;
  ibanName: string;
  birthdayShareLabel: string;
  studentLabel: string;
  studentNo: string;
  studentMbo: string;
  studentHbo: string;
  studentUniversity: string;
  photosLabel: string;
  photoTooltipExternal: string;
  photoTooltipInternal: string;
  photoTooltipInfo: string;
  photoYesAll: string;
  photoAskFirst: string;
  photoGroupOnly: string;
  photoInternalOk: string;
  photoNever: string;
  submit: string;
  submitAgree: string;
  privacyLink: string;
  errorPrefix: string;
}> = {
  nl: {
    pageTitleForm: "Registreer",
    pageTitleDone: "Registratie ontvangen",
    doneHeading: "Registratie ontvangen!",
    doneBody:
      "Je aanmelding is succesvol ontvangen. Het bestuur beoordeelt je aanvraag en stuurt je een uitnodigingsmail zodra je bent goedgekeurd. Dit duurt meestal enkele werkdagen.",
    doneHint: "Vragen? Neem contact op via ",
    contactVia: " via onze sociale media accounts.",
    somethingWrong:
      "Er is iets misgegaan, controleer je gegevens, probeer het opnieuw. Werkt het nog steeds niet? Neem contact op met het bestuur via bestuur@dsavdodeka.nl of via onze sociale media accounts.",
    voltaLabel: "Volta inschrijving inschakelen",
    voltaOn: "Registratie wordt ook naar Volta verzonden",
    voltaOff: "Demo modus: alleen backend registratie",
    language: "Taal/Language:",
    firstName: "Voornaam",
    nameInfix: "Tussenvoegsel",
    lastName: "Achternaam",
    initials: "Initialen",
    gender: "Geslacht:",
    genderMale: "Man",
    genderFemale: "Vrouw",
    genderOther: "Anders",
    email: "E-mail",
    phone: "Telefoonnummer",
    zipcode: "Postcode",
    city: "Plaats",
    address: "Straat",
    houseNumber: "Huisnummer",
    dateOfBirth: "Geboortedatum:",
    membershipLabel: "Soort lidmaatschap:",
    wedstrijdlid: "Wedstrijdlid (€54,75 per kwartaal)",
    recreantlid: "Recreantlid (€48,00 per kwartaal)",
    gastlid: "Gastlid (€45,00 per kwartaal)",
    directDebitConsent: "Automatische incasso en akkoord €5 registratiekosten",
    nonDutchBanksHint:
      "For non-dutch banks: please also send your BIC number to ",
    iban: "IBAN",
    ibanName: "Naam op rekening",
    birthdayShareLabel: "Leden mogen mijn verjaardag en leeftijd zien",
    studentLabel: "Ben je student?",
    studentNo: "Nee",
    studentMbo: "Ja, op een mbo",
    studentHbo: "Ja, op een hbo",
    studentUniversity: "Ja, op een universiteit",
    photosLabel: "Toestemming foto's?",
    photoTooltipInfo: "i",
    photoTooltipExternal:
      "Externe media: sociale media, website, etc. Dit kan door externen worden bekeken.",
    photoTooltipInternal:
      "Interne media: jaarboek, nieuwsbrief, besloten Instagram, fotoalbums gedeeld binnen Dodeka. Hier hebben externen geen toegang tot.",
    photoYesAll: "Ja, voor interne en externe media",
    photoAskFirst: "Alles eerst vragen",
    photoGroupOnly: "Alleen groepsfoto's (voor interne en externe media)",
    photoInternalOk: "Voor interne media wel, externe media eerst vragen",
    photoNever: "Nee, nooit",
    submit: "Registreer",
    submitAgree:
      "Door op registeer te klikken ga je akkoord met het eerder genoemde ",
    privacyLink: "privacybeleid",
    errorPrefix: "Error:",
  },
  en: {
    pageTitleForm: "Register",
    pageTitleDone: "Registration received",
    doneHeading: "Registration received!",
    doneBody:
      "Your sign-up has been received. The board will review your application and send you an invitation email once you are approved. This usually takes a few working days.",
    doneHint: "Questions? Contact us at ",
    contactVia: " or via our social media accounts.",
    somethingWrong:
      "Something went wrong — please check your details and try again. If it still does not work, contact the board at bestuur@dsavdodeka.nl or via our social media accounts.",
    voltaLabel: "Enable Volta sign-up",
    voltaOn: "Registration will also be sent to Volta",
    voltaOff: "Demo mode: backend registration only",
    language: "Language:",
    firstName: "First name",
    nameInfix: "Name infix (tussenvoegsel)",
    lastName: "Last name",
    initials: "Initials",
    gender: "Gender:",
    genderMale: "Male",
    genderFemale: "Female",
    genderOther: "Other",
    email: "Email",
    phone: "Phone number",
    zipcode: "Postal code",
    city: "City",
    address: "Street",
    houseNumber: "House number",
    dateOfBirth: "Date of birth:",
    membershipLabel: "Membership type:",
    wedstrijdlid: "Competitive member (€54.75 per quarter)",
    recreantlid: "Recreational member (€48.00 per quarter)",
    gastlid: "Guest member (€45.00 per quarter)",
    directDebitConsent:
      "Automatic direct debit and agreement to €5 registration fee",
    nonDutchBanksHint:
      "For non-Dutch banks: please also send your BIC number to ",
    iban: "IBAN",
    ibanName: "Account holder name",
    birthdayShareLabel: "Members may see my birthday and age",
    studentLabel: "Are you a student?",
    studentNo: "No",
    studentMbo: "Yes, at a vocational college (mbo)",
    studentHbo: "Yes, at a university of applied sciences (hbo)",
    studentUniversity: "Yes, at a research university",
    photosLabel: "Permission for photos?",
    photoTooltipInfo: "i",
    photoTooltipExternal:
      "External media: social media, website, etc. These can be viewed by anyone.",
    photoTooltipInternal:
      "Internal media: yearbook, newsletter, private Instagram, photo albums shared within Dodeka. External parties have no access to these.",
    photoYesAll: "Yes, for internal and external media",
    photoAskFirst: "Always ask first",
    photoGroupOnly: "Group photos only (for internal and external media)",
    photoInternalOk: "Internal media yes, ask first for external media",
    photoNever: "No, never",
    submit: "Register",
    submitAgree:
      "By clicking register you agree to the aforementioned ",
    privacyLink: "privacy policy",
    errorPrefix: "Error:",
  },
};

export const profileStrings: Translations<{
  inactiveHeading: string;
  inactiveBody: string;
}> = {
  nl: {
    inactiveHeading: "Lidmaatschap inactief",
    inactiveBody:
      "Je account is niet meer actief als lid van D.S.A.V. Dodeka. Neem contact op met het bestuur als je denkt dat dit niet klopt.",
  },
  en: {
    inactiveHeading: "Membership inactive",
    inactiveBody:
      "Your account is no longer active as a member of D.S.A.V. Dodeka. Contact the board if you think this is a mistake.",
  },
};
