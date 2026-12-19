import {
  COMPANY_LEGAL_NAME,
  COMPANY_CNPJ,
  COMPANY_INSTAGRAM_URL,
  COMPANY_INSTAGRAM_HANDLE,
  COMPANY_EMAIL,
  COMPANY_LOCATION_EN,
  WEB_APP_URL,
  BOT_START_PATH,
} from "../lang.mjs";

export const enDictionary = {
  lang: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  meta: {
    homeTitle: "Partidinha: WhatsApp AI Bot & SaaS for Amateur Sports",
    homeDescription:
      "Organize your weekly amateur sports matches right inside WhatsApp: automated attendance lists, payment reminders, balanced team draws, and live match stats.",
    aboutTitle: "About Partidinha: Sports Tech Startup, Business & Team",
    aboutDescription:
      "Learn about Partidinha (PARTIDINHA INOVA SIMPLES I.S.), a Brazilian Sports Tech startup building the social network for weekend athletes with an AI WhatsApp bot and mobile app.",
    privacyTitle: "Privacy Policy",
    privacyDescription:
      "Learn how Partidinha (PARTIDINHA INOVA SIMPLES I.S.) collects, uses, and protects personal data from group organizers and players under Brazil's LGPD.",
    termsTitle: "Terms of Use",
    termsDescription:
      "Read the Terms of Use for Partidinha (PARTIDINHA INOVA SIMPLES I.S.): rules governing the web/mobile app and integrated WhatsApp bot.",
  },
  navbar: {
    homeAriaLabel: "Partidinha, home page",
    navAriaLabel: "Main navigation",
    links: {
      howItWorks: "How it works",
      features: "Features",
      testimonials: "Reviews",
      pricing: "Pricing",
      faq: "FAQ",
      about: "About",
    },
    cta: "Open WhatsApp Bot",
    langSwitcherAriaLabel: "Select language",
  },
  footer: {
    homeAriaLabel: "Partidinha, home page",
    tagline: "© 2026 Partidinha. Built for real players. All rights reserved.",
    legalLine: `${COMPANY_LEGAL_NAME} · Brazilian Tax ID (CNPJ) ${COMPANY_CNPJ} · ${COMPANY_LOCATION_EN}`,
    navAriaLabel: "Footer links",
    links: {
      about: "About",
      privacy: "Privacy",
      terms: "Terms of Use",
      contact: "Contact",
      instagramAria: "Partidinha on Instagram",
      instagramLabel: COMPANY_INSTAGRAM_HANDLE,
    },
  },
  hero: {
    badge: "Partidinha AI Bot inside your WhatsApp",
    headlines: {
      A: 'Your weekly match <span class="text-gradient-cyan">on autopilot</span>',
      B: 'Your match organized, <span class="text-gradient-cyan">without the manual work</span>',
      C: 'An AI bot in your group that <span class="text-gradient-cyan">runs match day for you</span>',
      D: 'The pickup game that <span class="text-gradient-cyan">organizes itself</span>',
    },
    subtitle: "Attendance, payments and team draws, right in your WhatsApp group.",
    primaryCta: "Open WhatsApp Bot",
    secondaryCta: "See how it works",
    webAppPrompt: "Prefer the mobile app?",
    webAppCta: "Create in the App",
    heroImageAlt:
      "Smartphone displaying the Partidinha app Match Day screen with live score, team rosters, and goal and assist events",
  },
  features: {
    subtitle: "Features",
    titleHtml:
      'Less spreadsheet. <span class="text-gradient-light">More football.</span>',
    pillars: [
      {
        eyebrow: "Right in WhatsApp",
        title:
          "Your match list stays on WhatsApp — the bot joins the group to organize it",
        description:
          "Nobody installs an app. Confirming is just sending a message.",
      },
      {
        eyebrow: "No more unpaid fees",
        title:
          "Automatic reminders. Overdue players stay out.",
        description:
          "The bot reminds in the group or via DM and blocks overdue players.",
      },
      {
        eyebrow: "Match day",
        title:
          "Every play with video. Every player with highlights.",
        description:
          "Instant team draw, video linked to each goal, best moments per player.",
      },
    ],
    mockups: {
      whatsapp: {
        groupName: "Thursday Night FC",
        statusOnline: "Partidinha Bot · synced",
        announcementTitle: "⚽ Thu, 8:00 PM · Arena 212 Pitch",
        slotsBadge: "19/20 spots",
        listHeader: "Confirmed (members + list)",
        players: ["1. Gabriel 🧤", "2. Thiago", "3. Rafael Lima 🏆"],
        moreCount: "+ 16 confirmed players",
        userAuthor: "Matheus",
        userCmd: "@Partidinha join",
        botReplyName: "Partidinha Bot",
        botConfirmed: "✅ Matheus confirmed at spot #20!",
        botWaitlistNote: "List full. Waitlist fills in automatically.",
        syncChipLabel: "Admin App Check-in",
        syncChipValue: "20/20 confirmed · 3 on waitlist",
      },
      payments: {
        headerTitle: "Group Payments",
        monthLabel: "September 2026",
        receivedLabel: "Collected",
        receivedValue: "R$ 720.00",
        pendingLabel: "Pending",
        pendingValue: "R$ 135.00",
        whereToChargeLabel: "Where to remind pending players",
        channelGroup: "In group",
        channelPrivate: "Private DM (3)",
        channelHintGroup: "One summary in the group tagging pending players.",
        channelHintPrivate: "A private message with only each player's balance.",
        membersHeader: "Members & Guests",
        rows: [
          {
            initial: "J",
            name: "João Pedro",
            role: "Monthly",
            amount: "R$ 60",
            status: "paid",
            badge: "Paid",
          },
          {
            initial: "R",
            name: "Renato Augusto",
            role: "Monthly",
            amount: "R$ 60",
            status: "overdue",
            badge: "Overdue",
          },
          {
            initial: "C",
            name: "Coutinho",
            role: "Guest · Sep 12",
            amount: "R$ 15",
            status: "overdue",
            badge: "Reminded today",
          },
        ],
        blockCardBot: "Partidinha Bot · Auto-block active",
        blockCardCmd: "Renato: @Partidinha join",
        blockCardReply: "⛔ Renato, you have R$ 60.00 overdue. Settle up with the admin to unlock your spot.",
      },
      gameday: {
        matchHeader: "Match 11 · 10 min",
        clipsCountBadge: "4 clips",
        teamAName: "Blue Team",
        teamAScorers: "⚽ Thiago 2, Murilo, André",
        teamAScore: "4",
        teamBName: "Green Team",
        teamBScorers: "⚽ Gustavo 2, Pedro",
        teamBScore: "3",
        timelineLabel: "Plays with video",
        events: [
          {
            minute: "2'",
            team: "A",
            text: "Thiago (assist Gabriel)",
            duration: "0:28",
          },
          {
            minute: "5'",
            team: "A",
            text: "Murilo De Sousa",
            duration: "0:30",
          },
          {
            minute: "8'",
            team: "B",
            text: "Gustavo Queiroz",
            duration: "0:24",
          },
        ],
        watchMatchCta: "Watch match (4 clips)",
        videosTabTitle: "Videos & Highlights",
        filters: {
          highlights: "By match",
          mine: "My plays (3)",
          ranking: "Ranking",
        },
        heroTag: "BEST MOMENTS",
        heroTitle: "Best moments",
        heroMeta: "Top scorer: Thiago · Top assists: Gabriel",
        heroDuration: "4:15",
        heroWatch: "Watch",
        clipsRowTitle: "Cuts by player",
        mineRowTitle: "Highlights · Thiago",
        clipsRowCount: "3 cuts",
        playerClips: [
          {
            player: "⚽ Thiago",
            sub: "2' · assist Gabriel",
            tag: "GOAL",
            duration: "0:28",
            color: "#0DA6F2",
          },
          {
            player: "⚽ Murilo",
            sub: "5' · curled shot",
            tag: "GOAL",
            duration: "0:30",
            color: "#0DA6F2",
          },
          {
            player: "🧤 Thuan",
            sub: "7' · diving save",
            tag: "SAVE",
            duration: "0:19",
            color: "#22C55E",
          },
        ],
        rankingRows: [
          { pos: "1st", name: "Thiago", stats: "4G · 1A", badge: "Top Scorer" },
          { pos: "2nd", name: "Gabriel", stats: "1G · 3A", badge: "Playmaker" },
          { pos: "3rd", name: "Gustavo", stats: "2G · 0A", badge: "Highlight" },
        ],
      },
    },
  },
  howItWorks: {
    badge: "How it works",
    title: "Easier than scoring on an open goal",
    steps: [
      {
        step: "Step 01",
        title: "Create your group",
        content: "Create your account and set up your group in 2 minutes.",
        imageAlt:
          "Partidinha app Create Group screen with group name, WhatsApp invite link, sport, and venue",
      },
      {
        step: "Step 02",
        title: "Bot joins WhatsApp",
        content:
          "Paste the group invite link. The bot joins on its own.",
        imageAlt: "Simulated WhatsApp screen showing the Partidinha bot joining the group",
      },
      {
        step: "Step 03",
        title: "Schedule the match",
        content:
          "Set date and fee. The bot announces it and collects RSVPs.",
        imageAlt:
          "Partidinha app New Match screen with date, kickoff time, player cap, and team colors",
      },
      {
        step: "Step 04",
        title: "Show up and play",
        content:
          "Draw teams and log goals in the app.",
        imageAlt:
          "Partidinha app live match tracker with score, timer, and match events",
      },
    ],
  },
  testimonials: {
    badge: "Organizers who stopped stressing",
    title: "From group chat chaos to organized match days.",
    items: [
      {
        quote:
          "I used to spend two hours every week managing our match list on WhatsApp. Now I schedule the game in 30 seconds in the app and the bot handles the rest. My Saturday is mine again.",
        initial: "A",
        name: "Alexandre",
        role: "Amateur football admin for 4 years (TO, Brazil)",
        gradient: "bg-gradient-to-tr from-[#1E4A6B] to-[#38BDF8]",
      },
      {
        quote:
          "Automated payment reminders changed our group. Nobody stays overdue for months anymore, and the bot reminds everyone impartially so I don't have to be the bad guy.",
        initial: "B",
        name: "Bruno",
        role: "Amateur football admin for 2 years (PE, Brazil)",
        gradient: "bg-gradient-to-tr from-emerald-600 to-teal-400",
      },
      {
        quote:
          "We used to draw teams on scraps of paper. Now we open the app, tap once, and kick off — plus we get match stats posted right in our group.",
        initial: "A",
        name: "Arthur",
        role: "Amateur football admin for 2 years (TO, Brazil)",
        gradient: "bg-gradient-to-tr from-cyan-700 to-sky-400",
      },
    ],
  },
  pricing: {
    badge: "Simple SaaS Pricing",
    title: "Less than a post-game snack per month",
    subtitle: "No contract. Cancel anytime.",
    popularBadge: "Recommended",
    plans: [
      {
        name: "Single",
        title: "Pay-per-match",
        price: "R$ 14,90",
        period: "/match",
        description:
          "Pay only when you play.",
        features: [
          "No monthly commitment: pay only when you play",
          "WhatsApp group bot for confirmations & roster",
          "Balanced team draw & live match scoreboard",
        ],
        cta: "Use single match",
        popular: false,
      },
      {
        name: "Monthly",
        title: "Monthly subscription",
        price: "R$ 39,90",
        period: "/group/month",
        description:
          "For groups that play every week.",
        features: [
          "Unlimited matches and players in the group",
          "Full AI bot with Automated Payment Reminders",
          "Smart balanced team draws",
          "Season top-scorer leaderboards & match stats",
          "Automated reminders & notifications",
          "Priority organizer support",
        ],
        cta: "Start monthly plan",
        popular: true,
      },
    ],
    footnote: "First month free. No card required.",
  },
  faq: {
    badge: "Frequently Asked Questions",
    title: "Got questions?",
    items: [
      {
        id: 1,
        question: "Do players in my group need to download an app?",
        answer:
          "No. Only the group organizer uses the Partidinha Admin App. All other players interact directly with our bot inside your existing WhatsApp group.",
      },
      {
        id: 2,
        question: "Does the bot work in any WhatsApp group?",
        answer:
          "Yes. As long as you are an admin of the WhatsApp group, simply paste the group invite link into the Partidinha app and the bot joins automatically.",
      },
      {
        id: 3,
        question: "What if someone doesn't know the bot commands?",
        answer:
          "When the bot joins, it posts a clear welcome guide. It also understands natural messages and replies with helpful guidance whenever someone types an unfamiliar command.",
      },
      {
        id: 4,
        question: "Do I have to block players with overdue payments?",
        answer:
          "No. Automatic defaulter blocking is completely optional in your group settings. You can use only attendance lists, team draws, and stats if you prefer.",
      },
      {
        id: 5,
        question: "Does Partidinha process player payments directly?",
        answer:
          "Not yet. The bot automates payment reminders and attendance rules in WhatsApp, while players pay the organizer directly (e.g., via Pix or cash) and the organizer marks paid statuses in the app.",
      },
      {
        id: 6,
        question: "Do I need to pay to try it?",
        answer:
          "No. Your first month on the monthly subscription is free, with no credit card required upfront and no lock-in contract.",
      },
      {
        id: 7,
        question: "Can I manage multiple sports groups under one account?",
        answer:
          "Yes. A single organizer account can manage multiple groups, each with its own roster, schedule, and payment rules.",
      },
    ],
  },
  cta: {
    title: "Ready for kickoff?",
    subtitle: "Set up your group for free in 2 minutes.",
    primaryCta: "Open WhatsApp Bot",
    webAppCta: "Create in the App",
    pricingCta: "View SaaS pricing",
    footnote: "No credit card required. Free 30-day trial.",
  },
  widgets: {
    whatsappStatus: {
      groupTitle: "Thursday FC ⚽",
      participants: "Group • 24 members",
      commandVerb: "join",
      botTag: "Bot",
      matchHeaderLine1: "⚽ Thursday FC (Sat, 18:00)",
      matchHeaderLine2: "📍 South Arena Pitch",
      confirmedLine: "✅ Gabriel joined!",
    },
    whatsappJoin: {
      groupTitle: "Thursday FC",
      groupMembers: "Renan, Pedrinho, Neco and 11 others",
      todayPill: "TODAY",
      systemAddedPrefix: "Renan added ",
      botName: "Partidinha Bot",
      officialBadge: "official",
      introPrefix: "👋 Hey squad! From now on I handle ",
      introConfirmations: "attendance",
      introMiddle: ", ",
      introDraw: "team draws",
      introAnd: ", and ",
      introPix: "payment reminders",
      commandsHint: "Just mention the bot and type:",
      cmdJoin: "join",
      cmdLeave: "leave",
      cmdNick: "nickname",
      connectedPrefix: "✅ Group linked to ",
      connectedSuffix: "'s app. Ready for your first match!",
      reply1: "niceee, no more awkward payment DMs 😂",
      reply2: "now we just show up and play 🔥",
      inputPlaceholder: "Message",
    },
    botQr: {
      asideAria: "Chat with the Partidinha bot on WhatsApp",
      closeAria: "Close",
      onlineBadge: "Bot online",
      title: "Chat with our WhatsApp Bot",
      qrAlt: "QR code that opens a WhatsApp conversation with the Partidinha bot",
      caption: "Scan with your phone camera to try the bot live on WhatsApp.",
    },
    raffleModal: {
      title: "🔀 Balanced Team Draw Simulator",
      description:
        "See how Partidinha splits 10 confirmed players into 2 balanced squads:",
      button: "Draw Teams Now!",
      teamBlue: "🔵 Blue Squad",
      teamCyan: "🌐 Cyan Squad",
    },
  },
  centelhaStrip: {
    badge: "Selected Startup · Public Innovation",
    title: "Participant in Centelha 3 Tocantins",
    description:
      "Recognized by Brazil's national innovative entrepreneurship program promoted by MCTI and Finep (Federal Government) and executed by FAPT and the State Government of Tocantins.",
    ctaLabel: "About Partidinha",
    logosLabel: "Promoted & backed by",
    logos: {
      centelhaAlt: "Centelha Program — MCTI",
      faptGovToAlt: "FAPT and State Government of Tocantins",
      finepAlt: "Finep — Innovation and Research",
      mctiGovBrAlt: "MCTI and Federal Government of Brazil",
    },
  },
  about: {
    hero: {
      badge: "Sports Tech Startup",
      title: "Building the social network for weekend athletes",
      subtitle:
        "Partidinha is a Brazilian Sports Tech startup combining an AI WhatsApp bot with a mobile app for amateur sports organizers and weekend players.",
      primaryCta: "Try WhatsApp Bot",
      primaryHref: BOT_START_PATH,
      secondaryCta: "Open Mobile App",
      secondaryHref: WEB_APP_URL,
      factsTitle: "Company Information",
      facts: [
        { label: "Legal Entity", value: COMPANY_LEGAL_NAME },
        { label: "Tax ID (CNPJ)", value: COMPANY_CNPJ },
        { label: "Business Model", value: "SaaS · B2C & B2B2C" },
        { label: "Headquarters", value: COMPANY_LOCATION_EN },
        { label: "Contact", value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
        { label: "Instagram", value: COMPANY_INSTAGRAM_HANDLE, href: COMPANY_INSTAGRAM_URL },
      ],
    },
    business: {
      badge: "Business",
      title: "What we build and who we serve",
      lead:
        "We are a digital-native product startup building our own cloud SaaS — not an agency or IT consultancy.",
      cards: [
        {
          eyebrow: "Problem",
          title: "Chat chaos & app friction",
          description:
            "Organizers lose hours to messy chat lists, drop-outs, and chasing court fees. Traditional apps fail by forcing every player to download an app.",
        },
        {
          eyebrow: "Target Audience",
          title: "Group admins & sports venues",
          description:
            "Organizers of recurring amateur sports groups (B2C) and partner sports arenas (B2B2C). Players join for free inside WhatsApp.",
        },
        {
          eyebrow: "SaaS Model",
          title: "Zero-friction subscription",
          description:
            "SaaS subscription paid by the organizer: monthly plan (BRL 39.90/group) or single match (BRL 14.90/game), free for all players.",
        },
      ],
    },
    product: {
      badge: "Stage & Recognition",
      title: "Live in active groups and backed by Brazil's innovation ecosystem",
      stageBadge: "Current Stage: Live in Production · Active Public Beta",
      stageDescription:
        "AI WhatsApp bot and mobile app live in weekly real-world matches and local sports arena partnership, validating the platform directly inside active groups.",
      liveLinks: {
        appLabel: "Open Mobile App",
        appHref: WEB_APP_URL,
        botLabel: "Test WhatsApp Bot",
        botHref: BOT_START_PATH,
      },
    },
    centelha: {
      badge: "Institutional Recognition",
      title: "Participant in the Centelha 3 Tocantins Program",
      paragraph1:
        "Partidinha is a selected participant in Centelha 3 Tocantins, Brazil's national innovative entrepreneurship program backing high-impact deep-tech and software startups.",
      paragraph2:
        "Executed in Tocantins by FAPT and the State Government of Tocantins and promoted nationwide by MCTI and Finep (Federal Government of Brazil), this independent validation underscores our technical and market foundation.",
      officialLinkLabel: "Official Centelha TO page",
      officialLinkHref: "https://programacentelha.com.br/to",
      cardEyebrow: "Official program & institutional agencies",
      logos: {
        centelhaAlt: "Centelha Program — MCTI",
        faptGovToAlt:
          "FAPT — Tocantins Research Support Foundation and State Government of Tocantins",
        finepAlt: "Finep — Brazilian Innovation Agency",
        mctiGovBrAlt:
          "Ministry of Science, Technology and Innovation — Federal Government of Brazil",
      },
    },
    team: {
      badge: "Founding Team",
      title: "Who builds Partidinha",
      subtitle:
        "Three senior software engineer founders who experience organizing weekly sports firsthand.",
      photoAlt:
        "Kennedy Santos, Alexandre Kavalerski, and Alexandre Moraes presenting the official partidinha.com jersey",
      photoCaption:
        "From left to right: Kennedy Santos, Alexandre Kavalerski, and Alexandre Moraes.",
      linkedinCta: "LinkedIn",
      founders: [
        {
          name: "Kennedy Santos",
          roleBadge: "Co-founder",
          focus: "App, UX & Growth",
          bio: "Senior Software Engineer with a postgraduate degree (UNIPDS), focused on digital products, mobile interfaces, and user experience with React and React Native.",
          linkedin: "https://www.linkedin.com/in/qnedy",
        },
        {
          name: "Alexandre Kavalerski",
          roleBadge: "Founder",
          focus: "Product & Strategy",
          bio: "Senior Software Engineer at CESAR on international projects, holding an M.Sc. in Computer Science from CIn/UFPE.",
          linkedin: "https://www.linkedin.com/in/alexandrekavalerski",
        },
        {
          name: "Alexandre Moraes",
          roleBadge: "Co-founder",
          focus: "Platform & Infrastructure",
          bio: "Senior Software Engineer and Tech Lead at Sambatech, specializing in distributed systems and cloud (NestJS, PostgreSQL, AWS).",
          linkedin: "https://www.linkedin.com/in/alexandremt",
        },
      ],
    },
    contact: {
      badge: "Contact",
      title: "Get in touch with Partidinha",
      subtitle:
        "Direct channel for startup programs, partners, sports venues, and support.",
      emailCta: COMPANY_EMAIL,
      instagramCta: COMPANY_INSTAGRAM_HANDLE,
      legalSummary: `${COMPANY_LEGAL_NAME} · Tax ID (CNPJ) ${COMPANY_CNPJ} · ${COMPANY_LOCATION_EN}`,
    },
  },
  legal: {
    backToSite: "← Back to website",
    updatedLabel: "Last updated:",
    privacy: {
      title: "Privacy Policy",
      updatedAt: "December 18, 2026",
      legalNotice:
        "English translation provided for international transparency. Our operations are governed by Brazilian law, including Brazil's General Data Protection Law (LGPD — Law No. 13,709/2018).",
      intro:
        'This Privacy Policy explains how PARTIDINHA INOVA SIMPLES (I.S.), a Brazilian legal entity registered under Tax ID (CNPJ) 70.510.144/0001-73 ("Partidinha", "we", "our"), collects, uses, stores, and protects personal data from group organizers and players who use the Partidinha application and integrated WhatsApp bot ("Service"). By using the Service, you agree to the practices described here.',
      sections: [
        {
          heading: "1. Who we are",
          paragraphs: [
            "PARTIDINHA INOVA SIMPLES (I.S.) (CNPJ 70.510.144/0001-73), headquartered in Palmas, TO — Brazil, develops and operates Partidinha, a proprietary SaaS platform combining a web/mobile app and a WhatsApp bot to help amateur sports organizers manage matches, attendance, team draws, payment tracking, and player statistics. Our official Instagram profile is https://www.instagram.com/partidinhaapp (@partidinhaapp).",
          ],
        },
        {
          heading: "2. Data we collect",
          subSections: [
            {
              subHeading: "2.1 Data provided by the organizer",
              bullets: [
                "Name, email address, and phone number used during account registration;",
                "Group details (team name, WhatsApp group invite link);",
                "Match details: date, kickoff time, venue, and match fee;",
                "Payment status logs (who paid and who is pending), without storing third-party card or bank credentials.",
              ],
            },
            {
              subHeading: "2.2 Data provided by players via WhatsApp",
              bullets: [
                "WhatsApp phone number and display name;",
                "Responses to bot commands and group interactions (e.g., attendance confirmations);",
                "Match statistics logged by the organizer (goals, assists, cards, skill ratings).",
              ],
            },
            {
              subHeading: "2.3 Automatically collected data",
              bullets: [
                "Application usage telemetry (screens visited, feature actions);",
                "Technical device metadata and error logs for security, reliability, and product improvement.",
              ],
            },
          ],
        },
        {
          heading: "3. How we use data",
          bullets: [
            "Operate core Service features: attendance lists, team draws, payment reminders, and match statistics;",
            "Deliver automated WhatsApp bot messages in the group (match announcements, reminders, and leaderboards);",
            "Maintain, debug, secure, and improve the Service;",
            "Comply with applicable legal obligations and lawful requests from competent authorities.",
          ],
          paragraphs: ["We never sell personal data to third parties."],
        },
        {
          heading: "4. Data sharing",
          paragraphs: ["We may share data strictly as needed with:"],
          bullets: [
            "Meta/WhatsApp, to the extent required for bot messaging inside the group, subject to WhatsApp's own policies;",
            "Cloud infrastructure, AI processing, and hosting providers acting on our behalf under confidentiality obligations;",
            "Public authorities when required by law or court order.",
          ],
          closingParagraphs: [
            "Within a group, fellow members can view match information published by the organizer or posted by the bot in WhatsApp (such as confirmed rosters, payment status summaries, and leaderboards).",
          ],
        },
        {
          heading: "5. Storage and security",
          paragraphs: [
            "We apply reasonable technical and organizational safeguards to protect personal data against unauthorized access, loss, or alteration. Data is retained only as long as necessary to fulfill the purposes outlined in this policy or while an account remains active.",
          ],
        },
        {
          heading: "6. Your rights under LGPD",
          paragraphs: [
            "Under Brazil's General Data Protection Law (Law No. 13,709/2018 — LGPD), you may request at any time:",
          ],
          bullets: [
            "Confirmation of processing and access to your personal data;",
            "Correction of incomplete, inaccurate, or outdated data;",
            "Anonymization, blocking, or deletion of unnecessary or non-compliant data;",
            "Data portability to another service provider;",
            "Withdrawal of consent and deletion of data processed on that basis.",
          ],
          closingParagraphs: [
            `To exercise your rights with ${COMPANY_LEGAL_NAME} (CNPJ ${COMPANY_CNPJ}), email ${COMPANY_EMAIL}.`,
          ],
        },
        {
          heading: "7. Minors' data",
          paragraphs: [
            "The Service is not directed to individuals under 18 without guardian supervision. If an organizer registers underage players in a group, obtaining appropriate guardian authorization is the organizer's responsibility.",
          ],
        },
        {
          heading: "8. Changes to this policy",
          paragraphs: [
            "We may update this Privacy Policy periodically. Material updates will be communicated via email or in-app notice. Continued use of the Service constitutes acceptance of the updated version.",
          ],
        },
        {
          heading: "9. Contact & Data Controller",
          paragraphs: [
            `Data Controller: ${COMPANY_LEGAL_NAME} — CNPJ ${COMPANY_CNPJ} (${COMPANY_LOCATION_EN}). Questions regarding this policy can be sent to ${COMPANY_EMAIL} or via our official Instagram ${COMPANY_INSTAGRAM_URL}.`,
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      updatedAt: "December 18, 2026",
      legalNotice:
        "English translation provided for international transparency. These Terms are governed by the laws of the Federative Republic of Brazil.",
      intro:
        'These Terms of Use ("Terms") govern access to and use of the Partidinha platform (web/mobile application and integrated WhatsApp bot, the "Service"), operated by PARTIDINHA INOVA SIMPLES (I.S.), registered in Brazil under Tax ID (CNPJ) 70.510.144/0001-73. By creating an account or adding the bot to your group, you agree to these Terms.',
      sections: [
        {
          heading: "1. Description of the Service",
          paragraphs: [
            "Partidinha is a proprietary SaaS platform developed by PARTIDINHA INOVA SIMPLES (I.S.) (CNPJ 70.510.144/0001-73) enabling amateur sports group organizers to schedule matches, automate attendance confirmations, draw balanced teams, track group payments, and record match statistics with an AI bot integrated into WhatsApp.",
          ],
        },
        {
          heading: "2. Account registration and responsibility",
          bullets: [
            "To use the Admin App, the organizer must register with accurate and up-to-date information;",
            "You are responsible for safeguarding your account credentials and all activities performed under your account;",
            "You represent that you are an administrator of the WhatsApp group to which the bot is added, or hold explicit authorization to add it.",
          ],
        },
        {
          heading: "3. WhatsApp bot usage",
          paragraphs: [
            "The bot interacts inside the group through commands, natural-language messages, and automated updates (attendance lists, payment reminders, team draws, and stats). Bot operation relies on the WhatsApp platform and remains subject to WhatsApp's policies and availability.",
          ],
        },
        {
          heading: "4. Player payments within a group",
          paragraphs: [
            "Partidinha provides ledger tools for organizers to mark who has paid or owes match fees. The Service does not process, custody, or intermediate payments between players and organizers — transfers occur directly between group members outside the app. We are not liable for financial disputes among group participants.",
          ],
        },
        {
          heading: "5. Acceptable use",
          paragraphs: ["When using the Service, you agree not to:"],
          bullets: [
            "Use the bot or app to send spam, abusive, unlawful, or infringing content;",
            "Attempt to probe, modify, or disrupt Service infrastructure;",
            "Use participant data obtained through the Service for any purpose unrelated to organizing your sports group;",
            "Add the bot to WhatsApp groups without administrative permission.",
          ],
        },
        {
          heading: "6. SaaS plans and billing",
          paragraphs: [
            "Partidinha offers pay-per-match passes and monthly group subscriptions, and may offer a free trial period. Applicable pricing and plan terms are presented prior to purchase. Organizers may cancel subscriptions at any time in accordance with applicable consumer laws.",
          ],
        },
        {
          heading: "7. Intellectual property",
          paragraphs: [
            "All software code, trademarks, visual identity, and content of Partidinha are the exclusive property of PARTIDINHA INOVA SIMPLES (I.S.) or its licensors. These Terms grant only a limited, non-exclusive license to use the Service for its intended purpose.",
          ],
        },
        {
          heading: "8. Availability and updates",
          paragraphs: [
            "We strive to keep the Service continuously available, without guaranteeing uninterrupted or error-free operation. Features may be updated, evolved, or discontinued with reasonable notice when practicable.",
          ],
        },
        {
          heading: "9. Limitation of liability",
          paragraphs: [
            'The Service is provided "as is". To the maximum extent permitted by law, PARTIDINHA INOVA SIMPLES (I.S.) shall not be liable for indirect damages, lost profits, organizer decisions based on Service outputs, or third-party WhatsApp outages.',
          ],
        },
        {
          heading: "10. Termination",
          paragraphs: [
            "You may close your account and remove the bot from your WhatsApp group at any time. We reserve the right to suspend or terminate accounts that violate these Terms.",
          ],
        },
        {
          heading: "11. Changes to these Terms",
          paragraphs: [
            "We may revise these Terms periodically. Material changes will be notified by email or inside the application. Continued use of the Service constitutes acceptance of the revised Terms.",
          ],
        },
        {
          heading: "12. Governing law",
          paragraphs: [
            "These Terms are governed by the laws of the Federative Republic of Brazil, with venue in Palmas, State of Tocantins, unless mandatory statutory provisions specify otherwise.",
          ],
        },
        {
          heading: "13. Contact & Corporate Identification",
          paragraphs: [
            `${COMPANY_LEGAL_NAME} — CNPJ ${COMPANY_CNPJ} (${COMPANY_LOCATION_EN}). Questions about these Terms may be sent to ${COMPANY_EMAIL} or via our official Instagram ${COMPANY_INSTAGRAM_URL}.`,
          ],
        },
      ],
    },
  },
};
