import {
  COMPANY_LEGAL_NAME,
  COMPANY_CNPJ,
  COMPANY_INSTAGRAM_URL,
  COMPANY_INSTAGRAM_HANDLE,
  COMPANY_EMAIL,
  COMPANY_LOCATION_PT,
  WEB_APP_URL,
  BOT_START_PATH,
} from "../lang.mjs";

export const ptDictionary = {
  lang: "pt",
  htmlLang: "pt-BR",
  ogLocale: "pt_BR",
  meta: {
    homeTitle: "Partidinha: Bot no seu WhatsApp",
    homeDescription:
      "Organize sua pelada sem sair do WhatsApp: confirmação automática, cobrança dos devedores, sorteio de times e estatísticas, tudo gerido por um bot.",
    aboutTitle: "Sobre o Partidinha: Startup de Sports Tech, Negócio e Time",
    aboutDescription:
      "Conheça o Partidinha (PARTIDINHA INOVA SIMPLES I.S.), startup brasileira de Sports Tech construindo a rede social dos atletas de final de semana com bot com IA no WhatsApp e app mobile.",
    privacyTitle: "Política de Privacidade",
    privacyDescription:
      "Saiba como o Partidinha (PARTIDINHA INOVA SIMPLES I.S.) coleta, usa e protege os dados de administradores e jogadores no WhatsApp, em conformidade com a LGPD.",
    termsTitle: "Termos de Uso",
    termsDescription:
      "Leia os Termos de Uso do Partidinha (PARTIDINHA INOVA SIMPLES I.S.): regras de uso do app e do bot de WhatsApp.",
  },
  navbar: {
    homeAriaLabel: "Partidinha, página inicial",
    navAriaLabel: "Navegação principal",
    links: {
      howItWorks: "Como funciona",
      features: "Recursos",
      testimonials: "Depoimentos",
      pricing: "Planos",
      faq: "FAQ",
      about: "Sobre",
    },
    cta: "Acessar o bot",
    langSwitcherAriaLabel: "Selecionar idioma",
  },
  footer: {
    homeAriaLabel: "Partidinha, página inicial",
    tagline: "© 2026 Partidinha. Feito pra quem joga de verdade. Todos os direitos reservados.",
    legalLine: `${COMPANY_LEGAL_NAME} · CNPJ ${COMPANY_CNPJ} · ${COMPANY_LOCATION_PT}`,
    navAriaLabel: "Links do rodapé",
    links: {
      about: "Sobre",
      privacy: "Privacidade",
      terms: "Termos de Uso",
      contact: "Contato",
      instagramAria: "Instagram do Partidinha",
      instagramLabel: COMPANY_INSTAGRAM_HANDLE,
    },
  },
  hero: {
    badge: "O Bot do Partidinha no seu WhatsApp",
    headlines: {
      A: 'Sua pelada <span class="text-gradient-cyan">no piloto automático</span>',
      B: 'Sua pelada organizada, <span class="text-gradient-cyan">sem você fazer nada</span>',
      C: 'Tem um bot no seu grupo que <span class="text-gradient-cyan">organiza tudo sozinho</span>',
      D: 'A pelada que <span class="text-gradient-cyan">se organiza sozinha</span>',
    },
    subtitle: "Lista, cobrança e sorteio direto no grupo do WhatsApp.",
    primaryCta: "Acessar o bot",
    secondaryCta: "Ver como funciona",
    webAppPrompt: "Prefere pelo aplicativo?",
    webAppCta: "Criar pelo App",
    heroImageAlt:
      "Celular com o app Partidinha aberto na tela Dia do Jogo, mostrando o placar da partida, os jogadores de cada time e os eventos de gols e assistências",
  },
  features: {
    subtitle: "Recursos",
    titleHtml:
      'Menos planilha. <span class="text-gradient-light">Mais pelada.</span>',
    pillars: [
      {
        eyebrow: "Direto no WhatsApp",
        title:
          "Sua lista do jogo segue no WhatsApp: o bot entra no grupo pra organizar",
        description:
          "Confirmar presença é só mandar uma mensagem.",
      },
      {
        eyebrow: "Fim do calote",
        title:
          "Cobrança automática. Quem deve, fica de fora.",
        description:
          "O bot cobra no grupo ou no privado e bloqueia inadimplentes.",
      },
      {
        eyebrow: "Dia de jogo",
        title:
          "Cada lance com vídeo. Cada craque com seus destaques.",
        description:
          "Sorteio na hora, vídeo ligado a cada gol e melhores momentos por jogador.",
      },
    ],
    mockups: {
      whatsapp: {
        groupName: "Pelada de Quinta",
        statusOnline: "Bot do Partidinha · sincronizado",
        announcementTitle: "⚽ Quinta, 20h00 · Arena 212 Sul",
        slotsBadge: "19/20 vagas",
        listHeader: "Confirmados (mensalistas + lista)",
        players: ["1. Gabriel 🧤", "2. Thiago", "3. Rafael Lima 🏆"],
        moreCount: "+ 16 atletas confirmados",
        userAuthor: "Matheus",
        userCmd: "@Partidinha entrar",
        botReplyName: "Bot do Partidinha",
        botConfirmed: "✅ Matheus confirmado na vaga #20!",
        botWaitlistNote: "Lista cheia. Suplentes entram sozinhos.",
        syncChipLabel: "Check-in no App do Admin",
        syncChipValue: "20/20 confirmados · 3 suplentes na fila",
      },
      payments: {
        headerTitle: "Pagamentos do Grupo",
        monthLabel: "Setembro 2026",
        receivedLabel: "Recebido",
        receivedValue: "R$ 720,00",
        pendingLabel: "Pendente",
        pendingValue: "R$ 135,00",
        whereToChargeLabel: "Onde cobrar pendentes",
        channelGroup: "No grupo",
        channelPrivate: "No privado (3)",
        channelHintGroup: "Uma lista única no grupo, marcando os pendentes.",
        channelHintPrivate: "Mensagem individual só com o débito de cada um.",
        membersHeader: "Mensalistas & Avulsos",
        rows: [
          {
            initial: "J",
            name: "João Pedro",
            role: "Mensalista",
            amount: "R$ 60",
            status: "paid",
            badge: "Pago",
          },
          {
            initial: "R",
            name: "Renato Augusto",
            role: "Mensalista",
            amount: "R$ 60",
            status: "overdue",
            badge: "Em atraso",
          },
          {
            initial: "C",
            name: "Coutinho",
            role: "Avulso · 12/09",
            amount: "R$ 15",
            status: "overdue",
            badge: "Cobrado hoje",
          },
        ],
        blockCardBot: "Bot do Partidinha · Bloqueio ativo",
        blockCardCmd: "Renato: @Partidinha entrar",
        blockCardReply: "⛔ Renato, você tem R$ 60,00 pendente. Acerte com o admin pra liberar sua vaga.",
      },
      gameday: {
        matchHeader: "Partida 11 · 10 min",
        clipsCountBadge: "4 lances",
        teamAName: "Time Azul",
        teamAScorers: "⚽ Thiago 2, Murilo, André",
        teamAScore: "4",
        teamBName: "Time Verde",
        teamBScorers: "⚽ Gustavo 2, Pedro",
        teamBScore: "3",
        timelineLabel: "Lances com vídeo",
        events: [
          {
            minute: "2'",
            team: "A",
            text: "Thiago (assist. Gabriel)",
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
        watchMatchCta: "Assistir partida (4 lances)",
        videosTabTitle: "Vídeos & Destaques",
        filters: {
          highlights: "Por partida",
          mine: "Meus lances (3)",
          ranking: "Ranking",
        },
        heroTag: "MELHORES MOMENTOS",
        heroTitle: "Melhores momentos",
        heroMeta: "Artilheiro: Thiago · Garçom: Gabriel",
        heroDuration: "4:15",
        heroWatch: "Assistir",
        clipsRowTitle: "Cortes por jogador",
        mineRowTitle: "Destaques · Thiago",
        clipsRowCount: "3 cortes",
        playerClips: [
          {
            player: "⚽ Thiago",
            sub: "2' · assist. Gabriel",
            tag: "GOL",
            duration: "0:28",
            color: "#0DA6F2",
          },
          {
            player: "⚽ Murilo",
            sub: "5' · chute colocado",
            tag: "GOL",
            duration: "0:30",
            color: "#0DA6F2",
          },
          {
            player: "🧤 Thuan",
            sub: "7' · defesa difícil",
            tag: "DEFESA",
            duration: "0:19",
            color: "#22C55E",
          },
        ],
        rankingRows: [
          { pos: "1º", name: "Thiago", stats: "4 gols · 1 assist.", badge: "Artilheiro" },
          { pos: "2º", name: "Gabriel", stats: "1 gol · 3 assist.", badge: "Garçom" },
          { pos: "3º", name: "Gustavo", stats: "2 gols · 0 assist.", badge: "Destaque" },
        ],
      },
    },
  },
  howItWorks: {
    badge: "Como funciona",
    title: "Mais fácil que cobrar pênalti sem goleiro",
    steps: [
      {
        step: "Passo 01",
        title: "Crie seu grupo",
        content: "Crie sua conta e cadastre o time em 2 minutos.",
        imageAlt:
          "Tela Criar grupo do app Partidinha com nome do grupo, link de convite do WhatsApp, esporte e local",
      },
      {
        step: "Passo 02",
        title: "O bot entra no Whats",
        content:
          "Cole o link do grupo. O bot entra sozinho.",
        imageAlt: "Simulação do bot entrando no grupo do WhatsApp",
      },
      {
        step: "Passo 03",
        title: "Crie a partida",
        content:
          "Defina data e valor. O bot anuncia e colhe confirmações.",
        imageAlt:
          "Tela Marcar jogo do app Partidinha com data, horário, número de jogadores e cores dos times",
      },
      {
        step: "Passo 04",
        title: "Só chegar e jogar",
        content:
          "Sorteie os times e anote os gols no app.",
        imageAlt:
          "Tela da partida no app Partidinha com placar, cronômetro e eventos de gols e assistências",
      },
    ],
  },
  testimonials: {
    badge: "Times que pararam de sofrer",
    title: "De bagunça para organização. Em uma semana.",
    items: [
      {
        quote:
          "Antes eu passava 2 horas por semana organizando a pelada no Whats. Agora crio a partida em 30 segundos no app e o bot faz o resto. Meu sábado voltou a ser meu.",
        initial: "A",
        name: "Alexandre",
        role: "Admin de pelada há 4 anos (TO)",
        gradient: "bg-gradient-to-tr from-[#1E4A6B] to-[#38BDF8]",
      },
      {
        quote:
          "A cobrança automática mudou nosso fut. Ninguém mais fica devendo 3 meses ou dando preju pro admin. O bot cobra de forma imparcial no grupo sem eu precisar ser o chato.",
        initial: "B",
        name: "Bruno",
        role: "Admin de pelada há 2 anos (PE)",
        gradient: "bg-gradient-to-tr from-emerald-600 to-teal-400",
      },
      {
        quote:
          "A gente sorteava time no papel. Agora abre o app, clica e pronto. Ainda temos estatísticas de todo jogo direto no grupo.",
        initial: "A",
        name: "Arthur",
        role: "Admin de pelada há 2 anos (TO)",
        gradient: "bg-gradient-to-tr from-cyan-700 to-sky-400",
      },
    ],
  },
  pricing: {
    badge: "Escolha seu plano",
    title: "Menos que o valor de um lanche por mês",
    subtitle: "Sem contrato. Cancele quando quiser.",
    popularBadge: "Recomendado",
    plans: [
      {
        name: "Avulso",
        title: "Avulso por jogo",
        price: "R$ 14,90",
        period: "/partida",
        description:
          "Pague só quando tem pelada.",
        features: [
          "Sem mensalidade: paga só quando joga",
          "Bot no grupo com confirmações e lista de presença",
          "Sorteio de times e placar da partida",
        ],
        cta: "Usar avulso",
        popular: false,
      },
      {
        name: "Mensal",
        title: "Assinatura mensal",
        price: "R$ 39,90",
        period: "/grupo/mês",
        description:
          "Para quem joga toda semana.",
        features: [
          "Partidas e jogadores ilimitados no grupo",
          "Bot completo com Cobranças Automáticas",
          "Sorteio inteligente de times",
          "Tabelas de artilharia & Estatísticas",
          "Notificações push & Lembretes",
          "Suporte prioritário",
        ],
        cta: "Assinar mensal",
        popular: true,
      },
    ],
    footnote: "Primeiro mês grátis. Sem cartão.",
  },
  faq: {
    badge: "Dúvidas Frequentes",
    title: "Ainda com dúvida?",
    items: [
      {
        id: 1,
        question: "Meu grupo precisa baixar o app?",
        answer:
          "Não! Apenas você (o administrador) baixa o aplicativo. Seus jogadores interagem com o bot diretamente no grupo do WhatsApp, marcando o bot e digitando comandos simples como entrar ou sair.",
      },
      {
        id: 2,
        question: "O bot funciona em qualquer grupo de WhatsApp?",
        answer:
          "Sim! Basta você ser admin do grupo e fornecer o link de convite dentro do app Partidinha. O bot entra em instantes.",
      },
      {
        id: 3,
        question: "E se alguém não souber usar os comandos?",
        answer:
          "Assim que o bot entra no grupo ele manda um menu super simples explicativo. Se alguém digitar algo errado, o bot envia uma mensagem amigável mostrando os comandos e opções corretas.",
      },
      {
        id: 4,
        question: "Sou obrigado a bloquear quem atrasa o pagamento?",
        answer:
          "Não! O bloqueio fica nas configurações do grupo, e você decide se quer ativar. Se preferir usar só a lista de presença e o sorteio de times, pode deixar a cobrança e o bloqueio desligados — o admin escolhe só o que quiser usar.",
      },
      {
        id: 5,
        question: "O Partidinha cobra automaticamente via Pix ou cartão?",
        answer:
          "Ainda não. O bot automatiza o lembrete no grupo e o controle de quem pagou, mas quem recebe o pagamento (Pix, dinheiro, o que for) é você. Depois só marca no app quem já acertou.",
      },
      {
        id: 6,
        question: "Preciso pagar pra testar?",
        answer:
          "Não. O primeiro mês da assinatura mensal é grátis, sem pedir cartão. Sem contrato — se não gostar, cancela quando quiser.",
      },
      {
        id: 7,
        question: "Dá pra usar em mais de uma pelada com a mesma conta?",
        answer:
          "Sim! Você pode gerenciar mais de um grupo com a mesma conta, cada um com suas próprias configurações e cobranças.",
      },
    ],
  },
  cta: {
    title: "Bora pro campo?",
    subtitle: "Crie seu grupo grátis em 2 minutos.",
    primaryCta: "Acessar o bot",
    webAppCta: "Criar pelo App",
    pricingCta: "Ver planos e preços",
    footnote: "Sem necessidade de cartão de crédito. Teste 100% grátis.",
  },
  widgets: {
    whatsappStatus: {
      groupTitle: "Pelada das Quintas FC ⚽",
      participants: "Grupo • 24 participantes",
      commandVerb: "entrar",
      botTag: "Bot",
      matchHeaderLine1: "⚽ Pelada das Quintas FC (Sáb, 18:00)",
      matchHeaderLine2: "📍 Campo do Bairro Novo",
      confirmedLine: "✅ Gabriel entrou!",
    },
    whatsappJoin: {
      groupTitle: "Pelada das Quintas FC",
      groupMembers: "Renan, Pedrinho, Neco e mais 11",
      todayPill: "HOJE",
      systemAddedPrefix: "Renan adicionou ",
      botName: "Bot do Partidinha",
      officialBadge: "oficial",
      introPrefix: "👋 Fala, craques! A partir de agora eu cuido das ",
      introConfirmations: "confirmações",
      introMiddle: ", do ",
      introDraw: "sorteio dos times",
      introAnd: " e da ",
      introPix: "cobrança do Pix",
      commandsHint: "É só marcar o bot e digitar:",
      cmdJoin: "entrar",
      cmdLeave: "sair",
      cmdNick: "apelido",
      connectedPrefix: "✅ Grupo conectado ao app do ",
      connectedSuffix: ". Pode criar a primeira partida!",
      reply1: "boaaa, chega de cobrança no pv 😂",
      reply2: "agora é só chegar e jogar 🔥",
      inputPlaceholder: "Mensagem",
    },
    botQr: {
      asideAria: "Fale com o bot do Partidinha pelo WhatsApp",
      closeAria: "Fechar",
      onlineBadge: "Bot online",
      title: "Fale com o bot no WhatsApp",
      qrAlt: "QR code que abre a conversa com o bot do Partidinha no WhatsApp",
      caption: "Aponte a câmera do celular e comece a organizar sua pelada.",
    },
    raffleModal: {
      title: "🔀 Widget de Sorteio de Times",
      description:
        "Simule como o algoritmo do Partidinha divide os 10 jogadores confirmados em 2 times equilibrados:",
      button: "Sortear Agora!",
      teamBlue: "🔵 Time Azul",
      teamCyan: "🌐 Time Ciano",
    },
  },
  centelhaStrip: {
    badge: "Startup selecionada",
    title: "Participante do Centelha 3 Tocantins",
    description:
      "Projeto reconhecido pelo programa nacional de empreendedorismo inovador promovido por MCTI e Finep (Governo Federal), com execução da FAPT e do Governo do Tocantins.",
    ctaLabel: "Conheça o Partidinha",
    logosLabel: "Realização e fomento",
    logos: {
      centelhaAlt: "Programa Centelha — MCTI",
      faptGovToAlt: "FAPT e Governo do Estado do Tocantins",
      finepAlt: "Finep — Inovação e Pesquisa",
      mctiGovBrAlt: "MCTI e Governo Federal do Brasil",
    },
  },
  about: {
    hero: {
      badge: "Startup de Sports Tech",
      title: "Construindo a rede social dos atletas de final de semana",
      subtitle:
        "O Partidinha é uma startup brasileira de Sports Tech que une um bot com IA no WhatsApp a um app mobile para quem organiza e vive o esporte entre amigos.",
      primaryCta: "Testar Bot no WhatsApp",
      primaryHref: BOT_START_PATH,
      secondaryCta: "Acessar o App",
      secondaryHref: WEB_APP_URL,
      factsTitle: "Dados da Empresa",
      facts: [
        { label: "Razão Social", value: COMPANY_LEGAL_NAME },
        { label: "CNPJ", value: COMPANY_CNPJ },
        { label: "Modelo", value: "SaaS · B2C & B2B2C" },
        { label: "Sede", value: COMPANY_LOCATION_PT },
        { label: "Contato", value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
        { label: "Instagram", value: COMPANY_INSTAGRAM_HANDLE, href: COMPANY_INSTAGRAM_URL },
      ],
    },
    business: {
      badge: "Negócio",
      title: "O que fazemos e para quem construímos",
      lead:
        "Somos uma startup digital-native de produto próprio em nuvem — não prestamos consultoria nem software sob encomenda.",
      cards: [
        {
          eyebrow: "Problema",
          title: "Caos manual e fricção de apps",
          description:
            "Organizadores perdem horas com listas no chat, furos e cobrança de amigos. Apps comuns falham por exigir download de todos os atletas.",
        },
        {
          eyebrow: "Público-Alvo",
          title: "Admins de grupos e quadras",
          description:
            "Administradores de grupos esportivos recorrentes (B2C) e arenas parceiras (B2B2C). Os jogadores participam grátis direto no WhatsApp.",
        },
        {
          eyebrow: "Modelo SaaS",
          title: "Assinatura sem fricção",
          description:
            "SaaS pago pelo organizador: assinatura mensal (R$ 39,90/grupo) ou partida avulsa (R$ 14,90/jogo), sem custo nem instalação para o grupo.",
        },
      ],
    },
    product: {
      badge: "Estágio & Reconhecimento",
      title: "Em produção nos grupos e reconhecido no ecossistema de inovação",
      stageBadge: "Estágio Atual: Em Produção · Beta Público Ativo",
      stageDescription:
        "Bot com IA no WhatsApp e app mobile ativos em partidas semanais reais e em parceria com arena esportiva local, validando a plataforma direto nos grupos.",
      liveLinks: {
        appLabel: "Acessar o App",
        appHref: WEB_APP_URL,
        botLabel: "Testar Bot no WhatsApp",
        botHref: BOT_START_PATH,
      },
    },
    centelha: {
      badge: "Reconhecimento Institucional",
      title: "Participante do Programa Centelha 3 Tocantins",
      paragraph1:
        "O Partidinha é participante selecionado no Centelha 3 Tocantins, programa nacional de estímulo ao empreendedorismo inovador que apoia startups brasileiras de base tecnológica com alto potencial de impacto.",
      paragraph2:
        "Essa validação independente reúne no estado a FAPT e o Governo do Tocantins, com promoção nacional do MCTI e da Finep (Governo Federal), atestando a consistência tecnológica e de mercado do projeto.",
      officialLinkLabel: "Página oficial do Centelha TO",
      officialLinkHref: "https://programacentelha.com.br/to",
      cardEyebrow: "Programa oficial e agentes institucionais",
      logos: {
        centelhaAlt: "Programa Centelha — MCTI",
        faptGovToAlt:
          "FAPT — Fundação de Amparo à Pesquisa do Tocantins e Governo do Estado do Tocantins",
        finepAlt: "Finep — Inovação e Pesquisa",
        mctiGovBrAlt:
          "Ministério da Ciência, Tecnologia e Inovação — Governo Federal do Brasil",
      },
    },
    team: {
      badge: "Time Fundador",
      title: "Quem constrói o Partidinha",
      subtitle:
        "Três sócios, engenheiros de software que vivem a dor de organizar jogos toda semana.",
      photoAlt:
        "Kennedy Santos, Alexandre Kavalerski e Alexandre Moraes apresentando a camisa oficial partidinha.com",
      photoCaption:
        "Da esquerda para a direita: Kennedy Santos, Alexandre Kavalerski e Alexandre Moraes.",
      linkedinCta: "LinkedIn",
      founders: [
        {
          name: "Kennedy Santos",
          roleBadge: "Co-founder",
          focus: "App, UX e Growth",
          bio: "Engenheiro de Software Sênior, pós-graduado pela UNIPDS, focado em produtos digitais, interfaces mobile e experiência do usuário com React e React Native.",
          linkedin: "https://www.linkedin.com/in/qnedy",
        },
        {
          name: "Alexandre Kavalerski",
          roleBadge: "Founder",
          focus: "Produto e Estratégia",
          bio: "Engenheiro de Software Sênior no CESAR em projetos internacionais e Mestre em Ciência da Computação pelo CIn/UFPE.",
          linkedin: "https://www.linkedin.com/in/alexandrekavalerski",
        },
        {
          name: "Alexandre Moraes",
          roleBadge: "Co-founder",
          focus: "Plataforma e Infra",
          bio: "Engenheiro de Software Sênior e Tech Lead na Sambatech, especialista em sistemas distribuídos e cloud (NestJS, PostgreSQL, AWS).",
          linkedin: "https://www.linkedin.com/in/alexandremt",
        },
      ],
    },
    contact: {
      badge: "Contato",
      title: "Fale com o time do Partidinha",
      subtitle:
        "Canal direto para programas de startups, parceiros, arenas esportivas e suporte.",
      emailCta: COMPANY_EMAIL,
      instagramCta: COMPANY_INSTAGRAM_HANDLE,
      legalSummary: `${COMPANY_LEGAL_NAME} · CNPJ ${COMPANY_CNPJ} · ${COMPANY_LOCATION_PT}`,
    },
  },
  legal: {
    backToSite: "← Voltar para o site",
    updatedLabel: "Última atualização:",
    privacy: {
      title: "Política de Privacidade",
      updatedAt: "18 de dezembro de 2026",
      legalNotice: "",
      intro:
        'Esta Política de Privacidade explica como PARTIDINHA INOVA SIMPLES (I.S.), pessoa jurídica inscrita no CNPJ sob o nº 70.510.144/0001-73, responsável pelo Partidinha ("nós", "nosso"), coleta, usa, armazena e protege os dados pessoais dos administradores e jogadores que utilizam o aplicativo Partidinha e o bot de WhatsApp integrado ("Serviço"). Ao usar o Serviço, você concorda com as práticas descritas aqui.',
      sections: [
        {
          heading: "1. Quem somos",
          paragraphs: [
            "PARTIDINHA INOVA SIMPLES (I.S.) (CNPJ 70.510.144/0001-73), sediada em Palmas, TO — Brasil, desenvolve e opera o Partidinha, plataforma SaaS que combina aplicativo web/mobile e bot de WhatsApp para ajudar administradores de grupos esportivos amadores a organizar partidas, confirmar presença, sortear times, controlar pagamentos e registrar estatísticas. Nosso perfil oficial no Instagram é https://www.instagram.com/partidinhaapp (@partidinhaapp).",
          ],
        },
        {
          heading: "2. Dados que coletamos",
          subSections: [
            {
              subHeading: "2.1 Dados fornecidos pelo administrador",
              bullets: [
                "Nome, e-mail e telefone usados no cadastro da conta;",
                "Dados do grupo (nome do time, link de convite do WhatsApp);",
                "Informações de partidas: data, horário, local e valor cobrado;",
                "Registros de pagamento (quem pagou e quem está pendente), sem armazenar dados de cartão ou conta bancária de terceiros.",
              ],
            },
            {
              subHeading: "2.2 Dados fornecidos pelos jogadores via WhatsApp",
              bullets: [
                "Número de telefone e nome de exibição do WhatsApp;",
                "Respostas a comandos e interações com o bot (ex.: confirmações de presença);",
                "Estatísticas de jogo informadas pelo administrador (gols, assistências, cartões, nota de habilidade).",
              ],
            },
            {
              subHeading: "2.3 Dados coletados automaticamente",
              bullets: [
                "Dados de uso do aplicativo (telas acessadas, ações realizadas);",
                "Informações técnicas do dispositivo e logs de erro, para fins de segurança e melhoria do Serviço.",
              ],
            },
          ],
        },
        {
          heading: "3. Como usamos os dados",
          bullets: [
            "Operar as funcionalidades do Serviço: confirmações, sorteio de times, cobrança e estatísticas;",
            "Enviar mensagens automáticas do bot no grupo de WhatsApp (lembretes, cobranças e resultados);",
            "Melhorar, corrigir falhas e desenvolver novas funcionalidades do Serviço;",
            "Cumprir obrigações legais e responder a solicitações de autoridades competentes.",
          ],
          paragraphs: ["Não vendemos dados pessoais a terceiros."],
        },
        {
          heading: "4. Compartilhamento de dados",
          paragraphs: ["Podemos compartilhar dados com:"],
          bullets: [
            "Meta/WhatsApp, na medida necessária para o funcionamento do bot dentro do grupo, sujeito também às políticas do próprio WhatsApp;",
            "Fornecedores de infraestrutura em nuvem, IA e hospedagem que processam dados em nosso nome, sob obrigações contratuais de confidencialidade;",
            "Autoridades públicas, quando exigido por lei ou ordem judicial.",
          ],
          closingParagraphs: [
            "Dentro do próprio grupo, os demais jogadores podem visualizar informações que o administrador tornar públicas no app ou que o bot publicar no WhatsApp (por exemplo, lista de confirmados, saldo de pagamentos e estatísticas).",
          ],
        },
        {
          heading: "5. Armazenamento e segurança",
          paragraphs: [
            "Adotamos medidas técnicas e organizacionais razoáveis para proteger os dados contra acesso não autorizado, perda ou alteração. Os dados são mantidos pelo tempo necessário para cumprir as finalidades descritas nesta política ou enquanto sua conta estiver ativa.",
          ],
        },
        {
          heading: "6. Seus direitos (LGPD)",
          paragraphs: [
            "Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a qualquer momento:",
          ],
          bullets: [
            "Confirmação da existência de tratamento e acesso aos seus dados;",
            "Correção de dados incompletos, inexatos ou desatualizados;",
            "Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;",
            "Portabilidade dos dados a outro fornecedor de serviço;",
            "Revogação do consentimento e exclusão dos dados tratados com base nele.",
          ],
          closingParagraphs: [
            `Para exercer esses direitos junto a ${COMPANY_LEGAL_NAME} (CNPJ ${COMPANY_CNPJ}), entre em contato pelo e-mail ${COMPANY_EMAIL}.`,
          ],
        },
        {
          heading: "7. Dados de menores",
          paragraphs: [
            "O Serviço não é direcionado a menores de 18 anos sem supervisão de um responsável. Se um administrador cadastrar jogadores menores de idade, é de sua responsabilidade obter as autorizações necessárias.",
          ],
        },
        {
          heading: "8. Alterações desta política",
          paragraphs: [
            "Podemos atualizar esta Política de Privacidade periodicamente. Alterações relevantes serão comunicadas por e-mail ou dentro do aplicativo. O uso continuado do Serviço após a alteração implica concordância com a nova versão.",
          ],
        },
        {
          heading: "9. Contato e Controladora",
          paragraphs: [
            `Controladora: ${COMPANY_LEGAL_NAME} — CNPJ ${COMPANY_CNPJ} (${COMPANY_LOCATION_PT}). Dúvidas sobre esta política podem ser enviadas para ${COMPANY_EMAIL} ou pelo canal oficial ${COMPANY_INSTAGRAM_URL}.`,
          ],
        },
      ],
    },
    terms: {
      title: "Termos de Uso",
      updatedAt: "18 de dezembro de 2026",
      legalNotice: "",
      intro:
        'Estes Termos de Uso ("Termos") regem o acesso e uso do Partidinha (aplicativo web/mobile e bot de WhatsApp integrado, o "Serviço"), operado por PARTIDINHA INOVA SIMPLES (I.S.), inscrita no CNPJ sob o nº 70.510.144/0001-73. Ao criar uma conta ou adicionar o bot ao seu grupo, você concorda com estes Termos.',
      sections: [
        {
          heading: "1. Descrição do Serviço",
          paragraphs: [
            "O Partidinha é um software próprio (SaaS) desenvolvido por PARTIDINHA INOVA SIMPLES (I.S.) (CNPJ 70.510.144/0001-73) que permite a administradores de grupos esportivos amadores organizar partidas, gerenciar confirmações de presença, sortear times, controlar cobranças e registrar estatísticas com apoio de um bot que interage diretamente no grupo de WhatsApp.",
          ],
        },
        {
          heading: "2. Cadastro e responsabilidade da conta",
          bullets: [
            "Para usar o app, o administrador deve criar uma conta com dados verdadeiros e atualizados;",
            "Você é responsável por manter a confidencialidade das credenciais da sua conta e por todas as atividades realizadas nela;",
            "Você declara ser o administrador do grupo de WhatsApp no qual o bot é adicionado, ou possuir autorização para fazê-lo.",
          ],
        },
        {
          heading: "3. Uso do bot no WhatsApp",
          paragraphs: [
            "O bot interage no grupo por meio de comandos, linguagem natural e mensagens automáticas (confirmações, lembretes de pagamento, resultados de sorteio e estatísticas). O funcionamento do bot depende da plataforma WhatsApp e está sujeito às políticas dessa plataforma, incluindo eventuais limitações ou indisponibilidades fora do nosso controle.",
          ],
        },
        {
          heading: "4. Cobranças e pagamentos entre jogadores",
          paragraphs: [
            "O Partidinha oferece uma ferramenta para o administrador registrar quem pagou ou está devendo pelas partidas. O Serviço não processa nem intermedia pagamentos entre jogadores e administrador — qualquer cobrança e recebimento ocorre fora do app, por meio combinado entre as partes. Não nos responsabilizamos por disputas financeiras entre administrador e jogadores.",
          ],
        },
        {
          heading: "5. Conduta dos usuários",
          paragraphs: ["Ao usar o Serviço, você concorda em não:"],
          bullets: [
            "Utilizar o bot ou o app para enviar spam, conteúdo ofensivo, ilegal ou que viole direitos de terceiros;",
            "Tentar acessar, modificar ou interferir indevidamente na infraestrutura do Serviço;",
            "Utilizar dados de outros jogadores obtidos pelo Serviço para finalidades diferentes da organização do próprio grupo;",
            "Adicionar o bot a grupos sem ser administrador ou sem autorização para tanto.",
          ],
        },
        {
          heading: "6. Planos e cobrança pelo Serviço",
          paragraphs: [
            "O Partidinha oferece modalidade avulsa por partida e assinatura mensal por grupo, podendo disponibilizar período de teste gratuito. Os valores, formas de pagamento e condições de cada plano são informados antes da contratação. O cancelamento pode ser feito a qualquer momento pelo administrador, observada a legislação aplicável.",
          ],
        },
        {
          heading: "7. Propriedade intelectual",
          paragraphs: [
            "Todo o conteúdo, marca, design e código do Partidinha são de propriedade exclusiva de PARTIDINHA INOVA SIMPLES (I.S.) ou de seus licenciantes. Nenhuma disposição destes Termos concede qualquer direito de uso da marca ou do software além do necessário para utilizar o Serviço conforme sua finalidade.",
          ],
        },
        {
          heading: "8. Disponibilidade e alterações do Serviço",
          paragraphs: [
            "Buscamos manter o Serviço disponível de forma contínua, mas não garantimos operação ininterrupta ou livre de erros. Podemos alterar, suspender ou descontinuar funcionalidades mediante aviso razoável quando possível.",
          ],
        },
        {
          heading: "9. Limitação de responsabilidade",
          paragraphs: [
            'O Serviço é fornecido "como está". Na máxima extensão permitida pela lei, não nos responsabilizamos por danos indiretos, lucros cessantes ou decisões tomadas pelo administrador com base em informações geradas pelo Serviço, tampouco por indisponibilidades da plataforma WhatsApp.',
          ],
        },
        {
          heading: "10. Encerramento",
          paragraphs: [
            "Você pode encerrar sua conta a qualquer momento e remover o bot do seu grupo de WhatsApp. Podemos suspender ou encerrar contas que violem estes Termos, mediante aviso prévio sempre que razoavelmente possível.",
          ],
        },
        {
          heading: "11. Alterações destes Termos",
          paragraphs: [
            "Podemos atualizar estes Termos periodicamente. Mudanças relevantes serão comunicadas por e-mail ou dentro do aplicativo. O uso continuado do Serviço após a alteração implica concordância com a nova versão.",
          ],
        },
        {
          heading: "12. Legislação aplicável",
          paragraphs: [
            "Estes Termos são regidos pelas leis da República Federativa do Brasil, na comarca de Palmas — TO, salvo disposição legal aplicável em contrário.",
          ],
        },
        {
          heading: "13. Contato e Identificação da Empresa",
          paragraphs: [
            `${COMPANY_LEGAL_NAME} — CNPJ ${COMPANY_CNPJ} (${COMPANY_LOCATION_PT}). Dúvidas sobre estes Termos podem ser enviadas para ${COMPANY_EMAIL} ou via Instagram oficial em ${COMPANY_INSTAGRAM_URL}.`,
          ],
        },
      ],
    },
  },
};
