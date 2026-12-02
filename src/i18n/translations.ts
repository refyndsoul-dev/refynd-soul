export type Language = 'de' | 'en';

export interface TranslationCopy {
  meta: {
    homeTitle: string;
    homeDescription: string;
    experienceTitle: string;
    experienceDescription: string;
    imprintTitle: string;
    privacyTitle: string;
    structuredDescription: string;
    structuredArea: string;
  };
  nav: {
    home: string;
    experience: string;
    cta: string;
    mainAriaLabel: string;
    languageLabel: string;
    switchToGerman: string;
    switchToEnglish: string;
  };
  hero: {
    pillars: [string, string, string];
    title: string;
    lede: string;
    primaryCta: string;
    secondaryCta: string;
    logoAlt: string;
    facts: {
      startsLabel: string;
      startsValue: string;
      endsLabel: string;
      endsValue: string;
      groupLabel: string;
      groupValue: string;
      whereLabel: string;
      whereValue: string;
    };
  };
  whatItIs: {
    kicker: string;
    title: string;
    lede: string;
    getTitle: string;
    getItems: [string, string, string, string];
    isntTitle: string;
    isntItems: [string, string, string, string];
    whoTitle: string;
    whoParagraphs: [string, string];
  };
  stagesSummary: {
    title: string;
    lede: string;
    cta: string;
    stages: [
      {when: string; title: string; body: string; line: string},
      {when: string; title: string; body: string; line: string},
      {when: string; title: string; body: string; line: string},
    ];
  };
  homeCta: {
    title: string;
    body: string;
    button: string;
  };
  experiencePage: {
    kicker: string;
    title: string;
    lede: string;
    logoAlt: string;
    stages: [
      {when: string; title: string; paragraphs: string[]; closing: string},
      {when: string; title: string; paragraphs: string[]; closing: string},
      {when: string; title: string; paragraphs: string[]; closing: string},
    ];
    included: {
      kicker: string;
      title: string;
      columns: [string[], string[], string[]];
      whereTitle: string;
      whereBody: string;
      emergencyTitle: string;
      emergencyBody: string;
    };
    faq: {
      kicker: string;
      title: string;
      items: Array<{q: string; a: string}>;
    };
    request: {
      kicker: string;
      title: string;
      body1: string;
      body2: string;
    };
  };
  form: {
    honeypotLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    whenLabel: string;
    whenOptions: string[];
    whoLabel: string;
    whoOptions: string[];
    noteLabel: string;
    notePlaceholder: string;
    submitIdle: string;
    submitSending: string;
    orEmailPrefix: string;
    errorName: string;
    errorEmail: string;
    errorGeneric: string;
    errorNetwork: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodySuffix: string;
    summaryWhen: string;
    summaryWho: string;
    summaryRef: string;
    sendAnother: string;
    questionsLabel: string;
  };
  footer: {
    footerNavAriaLabel: string;
    tagline: string;
    imprint: string;
    privacy: string;
    location: string;
  };
  legal: {
    kicker: string;
    close: string;
    imprintTitle: string;
    privacyTitle: string;
    imprintLines: {
      brand: string;
      city: string;
      contactHeading: string;
      emailLabel: string;
      locationHeading: string;
      locationValue: string;
    };
    privacySections: Array<{heading: string; body: string}>;
  };
}

export const TRANSLATIONS: Record<Language, TranslationCopy> = {
  de: {
    meta: {
      homeTitle: 'Refynd Soul — 48 Stunden Digital-Detox-Auszeit bei München',
      homeDescription:
        '48 Stunden offline, 70 Minuten südlich von München bei Bad Tölz. Waldwege, See-Sauna, gemeinsames Kochen und echte Ruhe von Freitag 15:00 bis Sonntag 12:00 Uhr.',
      experienceTitle: 'Das 48-Stunden-Erlebnis — Refynd Soul bei München',
      experienceDescription:
        'Der Ablauf des Offline-Wochenendes bei Bad Tölz: Abschalten, Verbinden und Neu entdecken. Alle Leistungen, häufige Fragen und unverbindliche Platzanfrage.',
      imprintTitle: 'Impressum — Refynd Soul',
      privacyTitle: 'Datenschutz — Refynd Soul',
      structuredDescription:
        'Ein kuratiertes 48-Stunden-Offline-Wochenende, 70 Minuten südlich von München. Abschalten. Verbinden. Neu entdecken.',
      structuredArea: 'München und Bad Tölz, Bayern, Deutschland',
    },
    nav: {
      home: 'Startseite',
      experience: 'Das Erlebnis',
      cta: 'Platz anfragen',
      mainAriaLabel: 'Hauptnavigation',
      languageLabel: 'Sprache wählen',
      switchToGerman: 'Deutsch auswählen',
      switchToEnglish: 'Englisch auswählen',
    },
    hero: {
      pillars: ['Abschalten', 'Verbinden', 'Neu entdecken'],
      title: '48 Stunden offline, 70 Minuten von München entfernt.',
      lede: 'Am Freitagnachmittag gibst du dein Handy ab – am Sonntagmittag bekommst du es zurück. Dazwischen liegen Waldwege, klares Wasser, Feuer, gemeinsames Essen und ein Nachthimmel ohne Großstadtlicht.',
      primaryCta: 'Platz anfragen',
      secondaryCta: 'Das Erlebnis ansehen',
      logoAlt:
        'Das Refynd Soul Lotus-Symbol: gestapelte Steine unter einer Sonne in einer offenen Lotusblüte.',
      facts: {
        startsLabel: 'Beginn',
        startsValue: 'Freitag, 15:00 Uhr',
        endsLabel: 'Ende',
        endsValue: 'Sonntag, 12:00 Uhr',
        groupLabel: 'Gruppe',
        groupValue: 'Max. 16 Personen',
        whereLabel: 'Ort',
        whereValue: 'Bei Bad Tölz',
      },
    },
    whatItIs: {
      kicker: 'Mehr als Yoga & Meditation',
      title: 'Ein kuratiertes Offline-Wochenende für echte Erholung.',
      lede: 'Natur, ruhige Gespräche, Sauna, Achtsamkeit und Handwerk – gestaltet als ein stimmiges Wochenende statt eines vollgestopften Stundenplans. Das abgegebene Handy ist dabei nur der Anfang.',
      getTitle: 'Was dich erwartet',
      getItems: [
        'Versiegelte Handy-Box – sicher verwahrt bis Sonntagmittag',
        'Geführte Waldzeit, Baden im See, Lagerfeuer und Holzsauna',
        'Eine kleine Gruppe von 16 Menschen, die wirklich präsent sind',
        'Unterkunft, alle sechs Mahlzeiten und Transfer ab München inklusive',
      ],
      isntTitle: 'Was es nicht ist',
      isntItems: [
        'Strenge Schweigegelübde, die sich unnatürlich anfühlen',
        'Sechs Stunden täglich auf einer Meditationsmatte sitzen',
        'Ein Guru, ein Dogma oder eine spirituelle Lehre',
        'Verstecktes berufliches Netzwerken im Wellness-Gewand',
      ],
      whoTitle: 'Wer dabei ist',
      whoParagraphs: [
        'Menschen, deren Arbeit am Bildschirm stattfindet und deren Erholung ständig von Nachrichten unterbrochen wird. Die meisten reisen allein an – du brauchst weder Begleitung noch Gruppe.',
        'Keine Fitness-Voraussetzungen, keine Retreat-Erfahrung, nichts vorzubereiten.',
      ],
    },
    stagesSummary: {
      title: 'Drei Phasen. Ein Wochenende. In dieser Reihenfolge.',
      lede: 'Jedes Wochenende folgt demselben Bogen – damit du abschalten, draußen wieder ankommen und echte Klarheit mit in den Montag nehmen kannst.',
      cta: 'Das ganze Erlebnis ansehen',
      stages: [
        {
          when: 'Freitag 15:00 → Samstag 08:00',
          title: 'Abschalten',
          body: 'Ankommen, den Alltag vor der Tür lassen und Bildschirme gegen frische Waldluft, gemeinsames Kochen und ruhige Gespräche am Feuer tauschen.',
          line: 'Dein Kopf kommt zur Ruhe – ohne Alarme, Mails oder Push-Nachrichten.',
        },
        {
          when: 'Samstag 08:00 → Sonntag 07:00',
          title: 'Verbinden',
          body: 'Ein ganzer Tag offline in der Natur: kaltes Wasser am Morgen, tiefe Wälder, Handwerk, ungestörte Freizeit, Sauna und ein echter Sternenhimmel.',
          line: 'Zeit dehnt sich wieder aus, wenn nichts sie unterbricht.',
        },
        {
          when: 'Sonntag 07:00 → 12:00',
          title: 'Neu entdecken',
          body: 'Ein stiller Sonnenaufgang, Raum zum Festhalten dessen, was vor dem Montag zählt, und eine geerdete Abschlussrunde vor der Rückfahrt.',
          line: 'Du nimmst Klarheit mit, die im Alltag bleibt.',
        },
      ],
    },
    homeCta: {
      title: '48 Stunden. Nichts zu checken.',
      body: 'Kleine Gruppen, wenige Termine im Jahr bei Bad Tölz. Schreib uns kurz, wann es dir passt – wir schicken dir die nächsten Daten und Preise.',
      button: 'Platz anfragen',
    },
    experiencePage: {
      kicker: 'Das 48-Stunden-Erlebnis',
      title: 'Von Freitag um drei bis Sonntagmittag.',
      lede: 'Nur zwei Momente teilen alle gemeinsam: das sichere Einschließen der Geräte am Freitag und die Abschlussrunde am Sonntag. Alles dazwischen ist freiwillig und ohne Zeitdruck.',
      logoAlt: 'Das Refynd Soul Lotus-Symbol.',
      stages: [
        {
          when: 'Freitag 15:00 → Samstag 08:00',
          title: 'Abschalten',
          paragraphs: [
            'Du kommst bei warmem Tee am Feuer an – ohne Namensschilder und ohne „Was machst du beruflich?“. Um vier Uhr werden Handys, Smartwatches und Laptops gegen Quittung sicher in einer versiegelten Box bis Sonntagmittag verschlossen. Danach folgt ein ruhiger 45-minütiger Spaziergang in den Wald, ohne Gespräch und ohne festes Ziel.',
            'Das Abendessen kochen wir in kleinen Teams und essen gemeinsam an einer langen Tafel – mit je einer offenen Frage pro Gang statt oberflächlichem Geplänkel. Der Abend klingt am Feuer aus, während draußen alle Lichter abgeschaltet werden.',
          ],
          closing:
            'Die ersten zwei Stunden fühlen sich ungewohnt an. Spätestens beim Essen fallen die Schultern ab.',
        },
        {
          when: 'Samstag 08:00 → Sonntag 07:00',
          title: 'Verbinden',
          paragraphs: [
            'Der Morgen beginnt optional mit einem Sprung in den See und geführter Atemarbeit, gefolgt vom Frühstück im Freien. Am Vormittag verbringen wir drei ruhige Stunden im Wald – mit Sinnesübungen, einem stillen Platz allein im Moos und einer ausgedehnten Wanderung durch das Voralpenland.',
            'Am Nachmittag arbeitest du mit den Händen – beim Holzschnitzen, Töpfern oder Feuermachen – gefolgt von Zweier-Spaziergängen mit ehrlichen Impulsfragen, Schulter an Schulter statt im Verhör. Die späten Nachmittagsstunden vor dem Abendessen bleiben bewusst frei zum Ausruhen, Lesen oder Dösen.',
            'Nach dem Abendessen warten die holzbefeuerte Sauna direkt am Wasser, ein kaltes Tauchbad und ein freier Blick auf den Nachthimmel fernab von München.',
          ],
          closing:
            'Der Tag, den Gäste oft als den längsten beschreiben – im besten Sinne.',
        },
        {
          when: 'Sonntag 07:00 → 12:00',
          title: 'Neu entdecken',
          paragraphs: [
            'Der Sonntag startet mit dreißig stillen Minuten draußen im Morgenlicht. Nach dem Frühstück schreibst du einen einseitigen Brief an dein Zukunfts-Ich – wir schicken ihn dir dreißig Tage später per Post zu, mitten in einer ganz normalen Arbeitswoche.',
            'In der Abschlussrunde teilt jede Person, was sie mitnimmt und eine konkrete Gewohnheit, die sich verändern darf. Kurz vor dem Transfer zurück nach München um zwölf Uhr erhältst du dein Gerät in Ruhe zurück.',
          ],
          closing:
            'Du fährst nach Hause mit einer Erinnerung, die bereits auf dem Postweg zu dir ist.',
        },
      ],
      included: {
        kicker: 'Inklusive',
        title: 'Alles geregelt, sobald du ankommst.',
        columns: [
          [
            'Zwei Übernachtungen – Zweibett- oder Einzelzimmer',
            'Alle sechs Mahlzeiten, gemeinsam frisch gekocht',
          ],
          [
            'Zwei erfahrene Begleiter für maximal 16 Gäste',
            'See-Sauna, Kaltwasserbad und alle Materialien',
          ],
          [
            'Versicherte, versiegelte Geräteaufbewahrung',
            'Hin- und Rücktransfer ab München Hauptbahnhof',
          ],
        ],
        whereTitle: 'Deine Unterkunft',
        whereBody:
          'Ein restauriertes Forsthaus oberhalb eines Sees bei Bad Tölz – siebzig Minuten südlich von München. Acht Zimmer, eine große Küche, eine Sauna direkt am Ufer und ein barrierefreies Erdgeschoss.',
        emergencyTitle: 'Im Notfall jederzeit erreichbar',
        emergencyBody:
          'Deine Notfallkontakte erhalten vorab eine rund um die Uhr besetzte Festnetznummer. Offline zu sein bedeutet niemals, unerreichbar zu sein.',
      },
      faq: {
        kicker: 'Häufige Fragen',
        title: 'Gut zu wissen, bevor du fragst.',
        items: [
          {
            q: 'Was ist, wenn Familie oder Arbeit mich im Notfall erreichen müssen?',
            a: 'Vor deiner Anreise bekommst du eine Festnetznummer unserer Begleitung vor Ort für deine wichtigsten Kontakte. Im Ernstfall geben wir dir sofort Bescheid – du bist offline, aber nie abgeschnitten.',
          },
          {
            q: 'Werde ich ohne Handy unruhig oder fühle mich unwohl?',
            a: 'Die ersten zwei Stunden sind für fast alle ungewohnt, danach lässt der Reflex nach. Bei maximal 16 Gästen und ohne gezwungenes Geplänkel entstehen sowohl ruhige Auszeiten allein als auch echte Gespräche ganz von selbst.',
          },
          {
            q: 'Was kostet ein Platz und was ist alles dabei?',
            a: 'Übernachtung, alle sechs Mahlzeiten, Begleitung, Sauna, sichere Geräteverwahrung und der Transfer ab München Hauptbahnhof sind enthalten. Schick uns einfach eine kurze Anfrage – innerhalb von 24 Stunden senden wir dir Termine und Zimmerpreise.',
          },
          {
            q: 'Brauche ich Retreat-Erfahrung, Fitness oder Englischkenntnisse?',
            a: 'Nichts davon. Wanderungen und Eisbad sind sanft und immer freiwillig. Unsere Wochenenden sind offen für deutsch- und englischsprachige Gäste in und um München.',
          },
        ],
      },
      request: {
        kicker: 'Platz anfragen',
        title: 'Sag uns, dass du Interesse hast.',
        body1:
          'Wir veranstalten nur wenige Wochenenden im Jahr mit jeweils maximal sechzehn Plätzen. Schick uns eine kurze Nachricht und wir melden uns mit den nächsten Terminen, Zimmerpreisen und allen Details.',
        body2:
          'Keine Anzahlung, keine Werbung, völlig unverbindlich. Du erhältst innerhalb von 24 Stunden eine persönliche Antwort.',
      },
    },
    form: {
      honeypotLabel: 'Webseite',
      nameLabel: 'Dein Name',
      namePlaceholder: 'Anna Weber',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'anna@beispiel.de',
      whenLabel: 'Welcher Zeitraum passt?',
      whenOptions: [
        'Sobald ein Platz frei ist',
        'Winter',
        'Frühling',
        'Sommer',
        'Herbst',
      ],
      whoLabel: 'Ich komme …',
      whoOptions: [
        'Alleine',
        'Zu zweit',
        'Mit einer Gruppe',
        'Für mein Team',
      ],
      noteLabel: 'Gibt es etwas, das wir wissen sollten?',
      notePlaceholder: 'Ernährungswünsche, Barrierefreiheit oder Fragen …',
      submitIdle: 'Anfrage senden',
      submitSending: 'Anfrage wird gesendet …',
      orEmailPrefix: 'Oder schreib uns direkt an',
      errorName: 'Bitte gib deinen Namen ein.',
      errorEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      errorGeneric:
        'Deine Anfrage konnte gerade nicht gesendet werden. Bitte schreib an refyndsoul@gmail.com.',
      errorNetwork:
        'Verbindung fehlgeschlagen. Bitte versuche es erneut oder schreib an refyndsoul@gmail.com.',
      successTitle: 'Anfrage erhalten,',
      successBodyPrefix: 'Wir melden uns innerhalb von 24 Stunden bei',
      successBodySuffix: 'mit den nächsten Terminen und Preisen.',
      summaryWhen: 'Zeitraum',
      summaryWho: 'Teilnahme',
      summaryRef: 'Referenz',
      sendAnother: 'Weitere Anfrage senden',
      questionsLabel: 'Fragen?',
    },
    footer: {
      footerNavAriaLabel: 'Fußzeilen-Navigation',
      tagline: 'Abschalten. Verbinden. Neu entdecken.',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      location: 'Bei Bad Tölz, Bayern',
    },
    legal: {
      kicker: 'Rechtliche Hinweise',
      close: 'Schließen',
      imprintTitle: 'Impressum',
      privacyTitle: 'Datenschutz',
      imprintLines: {
        brand: 'Refynd Soul',
        city: 'München, Deutschland',
        contactHeading: 'Kontakt',
        emailLabel: 'E-Mail',
        locationHeading: 'Veranstaltungsort',
        locationValue: 'Forsthaus bei Bad Tölz, Bayern',
      },
      privacySections: [
        {
          heading: '1. Allgemeine Hinweise',
          body: 'Refynd Soul (München) verarbeitet personenbezogene Daten gemäß den Vorgaben der Datenschutz-Grundverordnung (DSGVO).',
        },
        {
          heading: '2. Platzanfragen über das Formular',
          body: 'Wenn du über das Anfrageformular deinen Namen, deine E-Mail-Adresse, den gewünschten Zeitraum, deine Gruppengröße sowie optionale Hinweise sendest, verwenden wir diese Angaben ausschließlich zur Beantwortung deiner Anfrage zu Terminen, Preisen und Verfügbarkeit.',
        },
        {
          heading: '3. Deine Rechte & Kontakt',
          body: 'Du kannst jederzeit Auskunft, Berichtigung oder Löschung deiner übermittelten Daten verlangen – schreib uns dazu einfach an refyndsoul@gmail.com.',
        },
      ],
    },
  },
  en: {
    meta: {
      homeTitle: 'Refynd Soul — 48-Hour Digital Detox Retreat Near Munich',
      homeDescription:
        'Unplug for 48 hours just 70 minutes from Munich near Bad Tölz. Forest walks, lakeside sauna, shared meals, and zero screens from Friday 15:00 to Sunday noon.',
      experienceTitle: 'The 48-Hour Experience — Refynd Soul Near Munich',
      experienceDescription:
        'Explore the 48-hour offline retreat near Bad Tölz: Reset, Reconnect, and Rediscover. See what is included, read FAQs, and request a place.',
      imprintTitle: 'Imprint (Impressum) — Refynd Soul',
      privacyTitle: 'Privacy Policy — Refynd Soul',
      structuredDescription:
        'A curated 48-hour offline experience, 70 minutes from Munich. Reset. Reconnect. Rediscover.',
      structuredArea: 'Munich and Bad Tölz, Bavaria, Germany',
    },
    nav: {
      home: 'Home',
      experience: 'The experience',
      cta: 'Request a place',
      mainAriaLabel: 'Main navigation',
      languageLabel: 'Select language',
      switchToGerman: 'Switch to German',
      switchToEnglish: 'Switch to English',
    },
    hero: {
      pillars: ['Reset', 'Reconnect', 'Rediscover'],
      title: 'Forty-eight hours offline, seventy minutes from Munich.',
      lede: 'Hand over your phone on Friday afternoon and get it back on Sunday at noon. In between: forest trails, lake water, firelight, shared meals, and a clear night sky far from city lights.',
      primaryCta: 'Request a place',
      secondaryCta: 'See the experience',
      logoAlt:
        'The Refynd Soul lotus mark: stacked stones beneath a sun, held in an open lotus.',
      facts: {
        startsLabel: 'Starts',
        startsValue: 'Friday, 15:00',
        endsLabel: 'Ends',
        endsValue: 'Sunday, 12:00',
        groupLabel: 'Group',
        groupValue: '16 people, max',
        whereLabel: 'Where',
        whereValue: 'Near Bad Tölz',
      },
    },
    whatItIs: {
      kicker: 'Beyond yoga & meditation',
      title: 'A curated digital-detox weekend, built for real rest.',
      lede: 'Nature, unhurried conversation, sauna, mindfulness, and hands-on craft—designed as one continuous weekend rather than a packed timetable. Putting your phone away is just the doorway.',
      getTitle: 'What you get',
      getItems: [
        'Sealed device lockbox so you never have to resist checking',
        'Guided forest walks, lake swimming, firelight, and sauna',
        'A small group of 16 people who are fully present',
        'Room, all six meals, and Munich shuttle handled',
      ],
      isntTitle: "What it isn't",
      isntItems: [
        'Strict silent-retreat rules you feel pressured to break',
        'Six hours a day sitting on a meditation mat',
        'A guru, doctrine, or spiritual belief system',
        'Awkward networking disguised as wellness',
      ],
      whoTitle: 'Who comes',
      whoParagraphs: [
        'People whose work lives on a screen and whose rest keeps getting interrupted by it. Most guests arrive on their own—no partner or group needed.',
        'No fitness requirement, no retreat experience, and nothing to prepare beforehand.',
      ],
    },
    stagesSummary: {
      title: 'Three stages. One weekend. In this order.',
      lede: 'Every weekend follows the same arc—helping you slow down, reconnect outdoors, and bring something real back to Monday.',
      cta: 'See the full experience',
      stages: [
        {
          when: 'Friday 15:00 → Saturday 08:00',
          title: 'Reset',
          body: 'Arrive, step out of rush mode, and trade screens for quiet forest air, shared cooking, and unhurried conversation around the fire.',
          line: 'Letting your mind settle with zero alerts or incoming messages.',
        },
        {
          when: 'Saturday 08:00 → Sunday 07:00',
          title: 'Reconnect',
          body: 'A full day offline in nature—cold water, deep woods, working with your hands, unscheduled free hours, sauna, and true night skies.',
          line: 'Time slows down when nothing interrupts it.',
        },
        {
          when: 'Sunday 07:00 → 12:00',
          title: 'Rediscover',
          body: 'A quiet sunrise, space to capture what matters before Monday, and a grounded closing circle before returning to Munich.',
          line: 'Leave with clarity you can actually keep.',
        },
      ],
    },
    homeCta: {
      title: 'Forty-eight hours. Nothing to check.',
      body: 'Small groups, held a few weekends each year near Bad Tölz. Tell us when suits you and we will send upcoming dates and pricing.',
      button: 'Request a place',
    },
    experiencePage: {
      kicker: 'The 48-hour experience',
      title: 'Friday at three to Sunday at noon.',
      lede: 'Only two moments are shared by everyone: locking away your devices on Friday, and the closing circle on Sunday. Everything between them is optional and unhurried.',
      logoAlt: 'The Refynd Soul lotus mark.',
      stages: [
        {
          when: 'Friday 15:00 → Saturday 08:00',
          title: 'Reset',
          paragraphs: [
            'You arrive to tea by the fire—no name badges and no job-title introductions. At four, phones, smartwatches, and laptops are signed into a sealed, insured lockbox until Sunday noon. Then we head out for a quiet forty-five minute walk into the forest with no fixed route.',
            'Dinner is cooked together in small teams and shared at one long table, guided by one thoughtful question per course instead of small talk. The evening winds down at the fire, and outdoor lights are turned off for true night skies.',
          ],
          closing:
            'The first two hours feel strange for everyone. By dinner, your shoulders drop.',
        },
        {
          when: 'Saturday 08:00 → Sunday 07:00',
          title: 'Reconnect',
          paragraphs: [
            'Dawn opens with an optional lake swim and guided breathwork, followed by breakfast outdoors. Mid-morning brings three unhurried hours in the forest: sensory exercises, a solo sit spot, and a proper walk through the foothills.',
            'In the afternoon, work with your hands—woodworking, pottery, or fire-making—followed by paired walks with meaningful prompts, shoulder to shoulder rather than face to face. Late afternoon before dinner is intentionally unscheduled free time to rest, read, or wander.',
            "After dinner: a wood-fired lakeside sauna, cold plunge, and stargazing far from Munich's city glow.",
          ],
          closing: 'The day guests call the longest—in the best possible way.',
        },
        {
          when: 'Sunday 07:00 → 12:00',
          title: 'Rediscover',
          paragraphs: [
            'Sunday begins with thirty silent minutes outside facing the morning light. After breakfast, you write a sealed one-page letter to yourself—we post it back to you thirty days later, right in the middle of an ordinary workweek.',
            'In the closing circle, everyone shares what they are taking home and one concrete habit they want to change. Devices are returned quietly one by one before the noon shuttle back to Munich.',
          ],
          closing:
            'You head home with a reminder already on its way to your mailbox.',
        },
      ],
      included: {
        kicker: "What's included",
        title: 'Everything handled once you arrive.',
        columns: [
          [
            'Two nights — shared twin or private room',
            'All six meals, cooked together in small teams',
          ],
          [
            'Two dedicated facilitators for up to 16 guests',
            'Lakeside sauna, cold plunge, and craft materials',
          ],
          [
            'Insured, sealed device storage',
            'Return shuttle from Munich Central Station (Hbf)',
          ],
        ],
        whereTitle: 'Where you stay',
        whereBody:
          "A restored forestry house above a lake near Bad Tölz — seventy minutes south of Munich. Eight bedrooms, a long communal kitchen, a sauna at the water's edge, and a step-free ground floor.",
        emergencyTitle: 'Still reachable in an emergency',
        emergencyBody:
          'Your emergency contact receives a staffed landline number before you arrive. Offline does not mean unreachable.',
      },
      faq: {
        kicker: 'Common questions',
        title: 'Good to know before you ask.',
        items: [
          {
            q: 'What if family or work needs to reach me in an emergency?',
            a: 'Before you arrive, we give you a staffed landline number to share with your emergency contacts. If something urgent happens, our facilitators find you right away—you are offline, never unreachable.',
          },
          {
            q: 'Will I feel restless or awkward without my phone?',
            a: 'The first two hours feel strange for almost everyone, then the urge to check fades. With 16 guests max and zero forced small talk, both quiet solo time and natural conversation come easily.',
          },
          {
            q: 'What does a place cost, and what is included?',
            a: 'Accommodation, all six meals, facilitation, sauna, sealed device storage, and the return shuttle from Munich Central Station are all included. Send a quick note below and we will reply within 24 hours with upcoming dates and room prices.',
          },
          {
            q: 'Do I need retreat experience, fitness, or German?',
            a: 'None of those. Walks and lake dips are gentle and always optional, and our weekends welcome both German- and English-speaking guests in and around Munich.',
          },
        ],
      },
      request: {
        kicker: 'Request a place',
        title: "Tell us you're interested.",
        body1:
          'We run a small number of weekends each year with sixteen places per retreat. Send a short note and we will reply with upcoming dates, room pricing, and full details.',
        body2:
          'No deposit, no spam, and no obligation. We reply personally within 24 hours.',
      },
    },
    form: {
      honeypotLabel: 'Website',
      nameLabel: 'Your name',
      namePlaceholder: 'Jane Fischer',
      emailLabel: 'Email',
      emailPlaceholder: 'jane@example.com',
      whenLabel: 'When suits you',
      whenOptions: [
        "As soon as there's a place",
        'Winter',
        'Spring',
        'Summer',
        'Autumn',
      ],
      whoLabel: 'Coming as',
      whoOptions: [
        'On my own',
        'With one other person',
        'With a group',
        'For my team',
      ],
      noteLabel: 'Anything we should know?',
      notePlaceholder: 'Dietary needs, accessibility, or questions…',
      submitIdle: 'Send my request',
      submitSending: 'Sending request…',
      orEmailPrefix: 'Or just email',
      errorName: 'Please enter your name.',
      errorEmail: 'Please enter a valid email address.',
      errorGeneric:
        'We could not send your request right now. Please email refyndsoul@gmail.com.',
      errorNetwork:
        'Could not send your request right now. Please try again or email refyndsoul@gmail.com.',
      successTitle: 'Request received,',
      successBodyPrefix: 'We will reply to',
      successBodySuffix:
        'within a day with upcoming weekend dates and pricing.',
      summaryWhen: 'When',
      summaryWho: 'Coming as',
      summaryRef: 'Reference',
      sendAnother: 'Send another request',
      questionsLabel: 'Questions?',
    },
    footer: {
      footerNavAriaLabel: 'Footer navigation',
      tagline: 'Reset. Reconnect. Rediscover.',
      imprint: 'Imprint',
      privacy: 'Privacy Policy',
      location: 'Near Bad Tölz, Bavaria',
    },
    legal: {
      kicker: 'Legal information',
      close: 'Close',
      imprintTitle: 'Imprint (Impressum)',
      privacyTitle: 'Privacy Policy',
      imprintLines: {
        brand: 'Refynd Soul',
        city: 'Munich, Germany',
        contactHeading: 'Contact',
        emailLabel: 'Email',
        locationHeading: 'Experience Location',
        locationValue: 'Forestry house near Bad Tölz, Bavaria',
      },
      privacySections: [
        {
          heading: '1. General Information',
          body: 'Refynd Soul (Munich) handles personal details in accordance with the European General Data Protection Regulation (GDPR).',
        },
        {
          heading: '2. Place Request Enquiries',
          body: 'When you submit the place-request form (name, email, preferred season, group format, and optional note), we process those details solely to reply with upcoming dates, pricing, and availability.',
        },
        {
          heading: '3. Your Rights & Contact',
          body: 'You may request access, correction, or deletion of your enquiry details at any time by writing to refyndsoul@gmail.com.',
        },
      ],
    },
  },
};
