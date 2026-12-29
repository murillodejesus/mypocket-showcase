const copy = {
  en: {
    navScreens: "Screens",
    navFeatures: "Features",
    navArch: "Architecture",
    navRoadmap: "Roadmap",
    tryExtractor: "Try Gemini Extractor",
    phoneMonth: "Dec 2026",
    stepPwa: "Offline-First PWA",
    stepGemini: "Gemini AI & Share",
    stepSupabase: "Supabase Auth & RLS",
    stepSecurity: "Defense-in-Depth",
    stepDrive: "Drive 24/7 Sync",
    footerLoc: "São Bento do Sul, SC, Brazil",
    footerGithub: "GitHub Profile",
    footerExtractor: "Gemini Extractor Demo",
    eyebrow: "VERSION 2.2.0 • OFFLINE-FIRST SMART FINANCE PWA • PRIVATE PRODUCTION REPO",
    heroTitle: "Smart Finance PWA engineered for zero-friction daily tracking",
    heroLead:
      "MyPocket combines full-stack engineering (Next.js 15, TypeScript, Supabase RLS, multi-user admin approval, 1-click personal Google Drive OAuth, pt-BR currency mask, smart credit-card closing-day billing, in-app camera preview & zoom, 6-month cashflow forecast & simulator, #tags, DevSecOps & 51 Vitest tests) with direct Gemini AI integration to turn receipts, voice notes, shared Pix screenshots, OFX and CSV files into clean financial insights — even offline.",
    m1: "Multi-User + Drive OAuth + pt-BR Mask + 51 Vitest Tests",
    m2: "Capture flows: In-App Camera, Voice, Share Target, OFX/CSV, Drive OAuth",
    m3: "Supabase RLS + AES-256 Drive Tokens + WebAuthn + 0 vulns",
    exploreScreens: "Explore Real Screens (11)",
    inspectArch: "Inspect Architecture & Security",
    aiClarityTitle: "Real production evolution:",
    aiClarityBody:
      "Built and refined across 17+ releases (v1.0 → v2.2.0) from real daily mobile usage — integrating multi-user admin approval, 1-click personal Google Drive OAuth (AES-256-GCM tokens), pt-BR currency mask, Gemini API structured extraction, credit-card closing-day billing, in-app camera preview/zoom, 6-month cashflow forecast & simulator, #tags, and PostgreSQL Row Level Security.",
    tabOverview: "Home",
    tabClosing: "AI Closing",
    tabCards: "Cards",
    tabSecurity: "Security",
    newBadge: "LATEST RELEASE • v2.2.0",
    newTitle: "What's New in v2.2.0 (Phase 1)",
    newSubtitle:
      "Brazilian pt-BR currency mask across all inputs, self-signup + 1-tap admin approval panel, mandatory 1-click per-user Google Drive OAuth onboarding & 51 Vitest tests.",
    r1Title: "Brazilian pt-BR Currency Mask",
    r1Body:
      "Dedicated CurrencyInput across all 11 monetary fields with live thousands dot and decimal comma (e.g., 1.522,59), eliminating Android keyboard comma blocking.",
    r2Title: "Self-Signup & Admin Approval Panel",
    r2Body:
      "New users request access directly on the login screen (user_profiles + RLS) and are approved or blocked in 1 tap from the admin-only management modal.",
    r3Title: "1-Click Personal Google Drive OAuth",
    r3Body:
      "Mandatory onboarding for approved users: connects their own Drive with restricted drive.file scope, auto-creates MyPocket folders & stores AES-256-GCM encrypted tokens.",
    r4Title: "Smart Card Closing & In-App Camera",
    r4Body:
      "Card prompt & closing-day billing shift on photo/audio/edit, plus 100% in-app camera with lens switcher, pinch zoom, Eco-RAM compression & review preview.",
    r5Title: "Cashflow Forecast, Simulator & #Tags",
    r5Body:
      "3–6 month cashflow forecast, interactive 'Can I Afford It?' installment simulator, free project #tags across Search/Analytics & 1-click import rollback.",
    r6Title: "DevSecOps, LGPD, WCAG AA & Vitest",
    r6Body:
      "HTTPS/CSRF/CORS middleware, magic-bytes upload verification, HMAC OAuth state, LGPD & WCAG 2.1 AA, standalone WebAuthn biometrics, 0 npm audit vulns & 51 Vitest tests.",
    galTitle: "Real App Screens (Emerald Pulse Dark Neon)",
    galSubtitle:
      "Captured directly from MyPocket running in demo mode — click any screen to inspect full resolution.",
    fltAll: "All (11)",
    fltCore: "Home & Capture",
    fltCards: "Cards & Splits",
    fltPlan: "Planning",
    archTitle: "Interactive Architecture & Security Explorer",
    archSubtitle:
      "Select any layer of the v2.2.0 production stack to inspect responsibilities, cryptography, and real engineering patterns.",
    featTitle: "Complete Product Ecosystem",
    featSubtitle:
      "Every module built for one-handed speed on mobile without connecting bank logins or Open Finance.",
    f1Title: "Multimodal AI & Zero-Friction Capture",
    f1Body:
      "In-app Eco-RAM camera for receipts, voice-to-multiple-transactions, Android Share Target for Pix screenshots, OFX/CSV bank statement parser, and natural-language quick entry (works offline too).",
    f2Title: "Credit Cards, Pay Statement & 6-Month Radar",
    f2Body:
      "Tracks multiple cards with closing/due dates, real statement total (yours + third parties), available limit bar, 1-click Pay Statement with undo, and 6-month future installments radar.",
    f3Title: "Expense Splitting & Third-Party Control",
    f3Body:
      "Split any transaction (÷2, ÷3, custom amounts/categories/people), auto-replicate splits across future installments, copy ready-to-send WhatsApp billing messages, and mark/undo received in bulk.",
    f4Title: "Planning: Calendar, Recurring, Caps & Goals",
    f4Body:
      "Multi-month interactive financial calendar, 1-tap recurring bills & salaries, individual category spending caps with live alerts, savings goals with monthly pace, and automatic merchant rules.",
    f5Title: "Offline-First Storage & Encrypted Backups",
    f5Body:
      "Service Worker shell cache + Persistent IndexedDB vault + FIFO sync queue let you track expenses offline. Export/restore 100% of data as SHA-256 verified JSON or AES-256-GCM encrypted files.",
    f6Title: "Hardened Security & Privacy",
    f6Body:
      "JWT + owner-lock on all 5 API routes, sliding-window rate limiting, strict CSP & HSTS headers, SHA-256 timing-safe webhook auth, CSV/URL sanitization, Privacy Mode (👁️), PIN PBKDF2 & WebAuthn biometrics.",
    roadTitle: "Product Evolution & Roadmap",
    roadSubtitle: "Continuous iterative delivery driven by real everyday usage.",
  },
  pt: {
    navScreens: "Telas",
    navFeatures: "Recursos",
    navArch: "Arquitetura",
    navRoadmap: "Roadmap",
    tryExtractor: "Testar Gemini Extractor",
    phoneMonth: "Dez 2026",
    stepPwa: "PWA Offline-First",
    stepGemini: "Gemini IA & Share",
    stepSupabase: "Supabase Auth & RLS",
    stepSecurity: "Segurança & Cripto",
    stepDrive: "Sync 24h Drive",
    footerLoc: "São Bento do Sul, SC, Brasil",
    footerGithub: "Perfil no GitHub",
    footerExtractor: "Demo Gemini Extractor",
    eyebrow: "VERSÃO 2.2.0 • PWA FINANCEIRO OFFLINE-FIRST • REPOSITÓRIO DE PRODUÇÃO PRIVADO",
    heroTitle: "PWA de Finanças Inteligentes feito para uso diário sem atrito",
    heroLead:
      "O MyPocket une engenharia full-stack (Next.js 15, TypeScript, Supabase RLS, cadastro com aprovação admin, Google Drive individual via OAuth em 1 clique, máscara monetária pt-BR, virada inteligente de fatura, câmera interna com prévia e zoom, previsão 6m + simulador, #tags e 51 testes Vitest) com integração direta da Gemini IA para transformar notas fiscais, áudios, prints de Pix, OFX e CSV em clareza financeira — mesmo sem internet.",
    m1: "Multi-usuário + Drive OAuth + Máscara BR + 51 testes",
    m2: "Canais: Câmera Interna, Áudio, Compartilhar, OFX/CSV e Drive OAuth",
    m3: "Supabase RLS + Tokens AES-256 + WebAuthn + 0 vulns",
    exploreScreens: "Explorar Telas Reais (11)",
    inspectArch: "Inspecionar Arquitetura & Segurança",
    aiClarityTitle: "Evolução real em produção:",
    aiClarityBody:
      "Construído e evoluído ao longo de 17+ versões (v1.0 → v2.2.0) a partir do uso real no celular — integrando cadastro com aprovação admin, Google Drive próprio em 1 clique (AES-256-GCM), máscara monetária pt-BR, extração Gemini API, virada de fatura, câmera interna com prévia/zoom, previsão 6m + simulador, #tags e Row Level Security.",
    tabOverview: "Início",
    tabClosing: "Fechamento",
    tabCards: "Cartões",
    tabSecurity: "Segurança",
    newBadge: "ÚLTIMA VERSÃO • v2.2.0",
    newTitle: "Novidades da v2.2.0 (Fase 1)",
    newSubtitle:
      "Máscara monetária pt-BR em todos os campos, cadastro com aprovação admin em 1 toque, onboarding obrigatório com Google Drive próprio via OAuth e 51 testes Vitest.",
    r1Title: "Máscara Monetária Brasileira (pt-BR)",
    r1Body:
      "Componente CurrencyInput em todos os 11 campos de valor com ponto de milhar automático e vírgula livre para centavos (ex.: 1.522,59), eliminando o bloqueio no Android.",
    r2Title: "Cadastro & Aprovação pelo Admin",
    r2Body:
      "Novos usuários criam conta na tela de login (user_profiles + RLS) e são aprovados ou bloqueados em 1 toque no painel exclusivo do administrador.",
    r3Title: "Google Drive Próprio via OAuth (1 Clique)",
    r3Body:
      "Onboarding obrigatório para usuários aprovados: conecta o próprio Drive (escopo drive.file), cria pastas MyPocket automaticamente e guarda tokens em AES-256-GCM.",
    r4Title: "Virada de Fatura & Câmera Interna",
    r4Body:
      "Escolha de cartão + virada automática de fatura na foto/áudio/edição, mais câmera 100% interna com troca de lentes, zoom por pinça, Eco RAM e prévia antes de enviar.",
    r5Title: "Fluxo 6m, Simulador & #Tags Livres",
    r5Body:
      "Previsão de fluxo de caixa 3–6 meses, simulador interativo 'Cabe no Bolso?', etiquetas #tag integradas à Busca Global e Análises e reversão de anexos em 1 clique.",
    r6Title: "DevSecOps, LGPD, WCAG AA & Vitest",
    r6Body:
      "Middleware HTTPS/CSRF/CORS, validação real de magic bytes, OAuth state HMAC, LGPD & WCAG 2.1 AA, Só Digital WebAuthn, 0 vulns npm e 51 testes Vitest.",
    galTitle: "Telas Reais do Aplicativo (Emerald Pulse Neon)",
    galSubtitle:
      "Capturadas diretamente do MyPocket em modo demonstração — clique em qualquer tela para ampliar.",
    fltAll: "Todas (11)",
    fltCore: "Home & Captura",
    fltCards: "Cartões & Terceiros",
    fltPlan: "Planejamento",
    archTitle: "Explorador Interativo de Arquitetura & Segurança",
    archSubtitle:
      "Selecione qualquer camada da stack v2.2.0 para inspecionar responsabilidades, criptografia e padrões reais de engenharia.",
    featTitle: "Ecossistema Completo do Produto",
    featSubtitle:
      "Cada módulo foi desenhado para velocidade com uma mão no celular, sem conectar senhas bancárias nem Open Finance.",
    f1Title: "Captura Multimodal com IA & Sem Atrito",
    f1Body:
      "Câmera leve Eco-RAM para notas fiscais, áudio que extrai múltiplos gastos, Web Share Target para prints de Pix, parser OFX/CSV e entrada rápida por frase (funciona offline também).",
    f2Title: "Cartões, Pagar Fatura & Radar 6 Meses",
    f2Body:
      "Acompanha múltiplos cartões com fechamento/vencimento, fatura real (seus gastos + terceiros), limite livre, botão Pagar Fatura em 1 clique (com desfazer) e radar de parcelas futuras.",
    f3Title: "Divisão de Gastos & Controle de Terceiros",
    f3Body:
      "Divida qualquer compra (÷2, ÷3 ou partes livres), replique a divisão automaticamente em parcelas futuras, copie cobranças prontas para WhatsApp e marque/desfaça recebidos em lote.",
    f4Title: "Planejamento: Calendário, Fixas, Tetos & Metas",
    f4Body:
      "Calendário financeiro multi-meses, lançamento de contas recorrentes em 1 toque, tetos individuais por categoria com alertas, caixinhas com ritmo mensal e regras automáticas.",
    f5Title: "Armazenamento Offline & Backups Criptografados",
    f5Body:
      "Service Worker + cofre IndexedDB persistente + fila FIFO de sincronização. Exporte e restaure 100% dos dados em JSON verificado com SHA-256 ou criptografado AES-256-GCM.",
    f6Title: "Segurança & Privacidade Blindadas",
    f6Body:
      "JWT + trava de proprietário nas 5 APIs, Rate Limiting, headers CSP e HSTS, webhook SHA-256 timing-safe, proteção anti-CSV/URL, Modo Privacidade (👁️), PIN PBKDF2 e biometria WebAuthn.",
    roadTitle: "Evolução do Produto & Roadmap",
    roadSubtitle: "Entregas contínuas guiadas pelo uso real no dia a dia.",
  },
};

const screenshots = [
  {
    file: "./screenshots/home.png",
    cat: "core",
    en: {
      title: "Interactive Emerald Pulse Home",
      desc: "Dynamic aura hero card, income/expense/pending toggles, monthly budget bar & floating dock.",
    },
    pt: {
      title: "Tela Inicial Emerald Pulse",
      desc: "Hero interativo com aura dinâmica, receitas/despesas/a pagar, teto mensal e dock flutuante.",
    },
  },
  {
    file: "./screenshots/quick-capture.png",
    cat: "core",
    en: {
      title: "Animated + Neon Quick Capture",
      desc: "1-tap access to Eco-RAM AI Photo, Voice Note, OFX/CSV Import, and Manual Entry.",
    },
    pt: {
      title: "Menu Rápido Neon (+)",
      desc: "Acesso em 1 toque a Foto IA (Câmera Leve), Áudio, OFX/CSV e Lançamento Manual.",
    },
  },
  {
    file: "./screenshots/cards.png",
    cat: "cards",
    en: {
      title: "Credit Cards & 6-Month Radar",
      desc: "Real statement breakdown (yours vs. third parties), limit bar, 1-click Pay Invoice & installments forecast.",
    },
    pt: {
      title: "Cartões & Radar de Parcelas",
      desc: "Fatura real (seus gastos vs. terceiros), limite livre, Pagar Fatura em 1 clique e projeção de 6 meses.",
    },
  },
  {
    file: "./screenshots/splits.png",
    cat: "cards",
    en: {
      title: "Smart Expense Splitting",
      desc: "Split ÷2, ÷3 or custom shares across categories & people — auto-replicated on future installments.",
    },
    pt: {
      title: "Divisão Inteligente de Gastos",
      desc: "Divida em ÷2, ÷3 ou partes livres entre categorias e pessoas — replicado em parcelas futuras.",
    },
  },
  {
    file: "./screenshots/third-party.png",
    cat: "cards",
    en: {
      title: "Third-Party Reimbursements",
      desc: "Track what friends/family owe, copy WhatsApp billing summary, and mark/undo received in bulk.",
    },
    pt: {
      title: "Terceiros & Cobrança WhatsApp",
      desc: "Separe gastos emprestados, copie a cobrança pronta para WhatsApp e marque ou desfaça em lote.",
    },
  },
  {
    file: "./screenshots/calendar.png",
    cat: "planning",
    en: {
      title: "Multi-Month Financial Calendar",
      desc: "Navigate current and future months to visualize bill due dates, card closing days, and recurring items.",
    },
    pt: {
      title: "Calendário Financeiro Multi-Meses",
      desc: "Navegue pelos próximos meses vendo vencimentos, fechamento de cartões e contas previstas.",
    },
  },
  {
    file: "./screenshots/budgets.png",
    cat: "planning",
    en: {
      title: "Category Spending Caps",
      desc: "Individual monthly caps per category with real-time progress bars and 80%/100% smart alerts.",
    },
    pt: {
      title: "Tetos por Categoria",
      desc: "Limites individuais por categoria com barra em tempo real e alertas automáticos em 80%/100%.",
    },
  },
  {
    file: "./screenshots/goals.png",
    cat: "planning",
    en: {
      title: "Savings Goals (Caixinhas)",
      desc: "Visual goals with 1-tap deposits/withdrawals and automatic suggested monthly savings pace.",
    },
    pt: {
      title: "Caixinhas & Metas de Reserva",
      desc: "Metas visuais com aporte/retirada em 1 toque e cálculo automático de ritmo mensal.",
    },
  },
  {
    file: "./screenshots/recurring.png",
    cat: "planning",
    en: {
      title: "Automatic Recurring Rules",
      desc: "Register salary, rent, and subscriptions once — launch the entire month in 1 tap without duplicates.",
    },
    pt: {
      title: "Recorrentes Automáticos",
      desc: "Cadastre salário, aluguel e assinaturas uma vez e lance o mês todo em 1 clique sem duplicar.",
    },
  },
  {
    file: "./screenshots/dock-settings.png",
    cat: "core",
    en: {
      title: "Customizable Dock, Glow & PT/EN",
      desc: "Pick any 4 shortcuts around the centered + button, adjust neon glow intensity, and switch languages.",
    },
    pt: {
      title: "Dock Personalizável, Neon & PT/EN",
      desc: "Escolha os 4 atalhos ao redor do botão +, ajuste o brilho neon e alterne o idioma.",
    },
  },
  {
    file: "./screenshots/splash.png",
    cat: "core",
    en: {
      title: "Animated Neon Splash Screen",
      desc: "Smooth PWA launch screen with pulsing emerald rings and zero white flash on mobile.",
    },
    pt: {
      title: "Splash Screen Animada Neon",
      desc: "Tela de abertura fluida no celular com anéis verde neon pulsantes e zero flash branco.",
    },
  },
];

const stages = {
  pwa: {
    en: {
      title: "01. Offline-First Next.js 15 PWA + IndexedDB",
      desc: "Installable mobile-first PWA powered by a custom Service Worker and persistent IndexedDB vault so you can open MyPocket and log transactions even in airplane mode.",
      bullets: [
        "Network-First HTML + Cache-First static bundles (/sw.js) — API routes never cached",
        "Persistent Storage API + IndexedDB snapshot & 21-op FIFO queue across every entity",
        "DevSecOps (CSRF/CORS/magic bytes/HMAC OAuth) + LGPD/WCAG AA + 51 Vitest tests",
      ],
    },
    pt: {
      title: "01. PWA Offline-First em Next.js 15 + IndexedDB",
      desc: "PWA instalável com Service Worker próprio e cofre persistente no IndexedDB para abrir o app e lançar gastos mesmo em modo avião.",
      bullets: [
        "HTML Network-First + assets estáticos em cache (/sw.js) — rotas /api nunca em cache",
        "Armazenamento persistente + snapshot no IndexedDB e fila FIFO de 21 operações em todas as entidades",
        "DevSecOps (CSRF/CORS/magic bytes/OAuth HMAC) + LGPD/WCAG AA + 51 testes Vitest",
      ],
    },
    code: `// Offline FIFO Queue: instant local UX + cloud sync on reconnect
await saveOfflineSnapshot(userVault);
await enqueueOfflineOp({
  id: crypto.randomUUID(),
  userId,
  type: "insert_transactions",
  rows: createdTransactions,
});
window.addEventListener("online", () => flushOfflineQueue());`,
  },
  gemini: {
    en: {
      title: "02. Gemini AI Layer & Android Web Share Target",
      desc: "Direct Gemini API multimodal integration with structured JSON schemas powering receipt/voice extraction, in-app financial assistant, and v2.0 AI Monthly Closing.",
      bullets: [
        "Web Share Target (/share-target) receives Pix screenshots, PDFs & CSVs from Android Share Sheet",
        "Read-once ephemeral share inbox wiped immediately after capture",
        "Strict MIME allowlist, payload size caps, and minimized client data egress",
      ],
    },
    pt: {
      title: "02. Camada Gemini IA & Web Share Target (Android)",
      desc: "Integração multimodal com Gemini API usando saída JSON estruturada para notas, áudios, assistente interativo e Fechamento Mensal IA da v2.0.",
      bullets: [
        "Web Share Target (/share-target) recebe prints de Pix, PDFs e CSV direto do menu Compartilhar",
        "Caixa efêmera read-once apagada imediatamente após leitura no aparelho",
        "Allowlist estrita de MIME, limite de payload e minimização de dados enviados",
      ],
    },
    code: `// Web Share Target in public/manifest.json + /sw.js
"share_target": {
  "action": "/share-target",
  "method": "POST",
  "enctype": "multipart/form-data",
  "params": {
    "files": [{ "name": "media", "accept": ["image/*", "application/pdf", ".csv", ".ofx"] }]
  }
}`,
  },
  supabase: {
    en: {
      title: "03. Supabase Auth & PostgreSQL Row Level Security",
      desc: "All 11 relational tables enforce PostgreSQL RLS policies plus server-side JWT verification and owner-lock on every protected API endpoint.",
      bullets: [
        "Row-level isolation via auth.uid() = user_id on all 11 tables (including import_batches)",
        "Defense-in-depth explicit .eq('user_id', userId) on client mutations",
        "Zero service-role or API keys exposed in client JS bundles",
      ],
    },
    pt: {
      title: "03. Supabase Auth & Row Level Security no PostgreSQL",
      desc: "Todas as 11 tabelas relacionais aplicam políticas RLS no banco somadas à validação JWT + trava de proprietário em todas as rotas de API.",
      bullets: [
        "Isolamento por linha via auth.uid() = user_id nas 11 tabelas (incluindo import_batches)",
        "Defesa em profundidade com .eq('user_id', userId) explícito nas mutações",
        "Zero vazamento de service_role ou chaves privadas nos bundles do navegador",
      ],
    },
    code: `-- Enforced across all 10 tables in PostgreSQL
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "transactions_owner_all"
  ON public.transactions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);`,
  },
  security: {
    en: {
      title: "04. Defense-in-Depth Security & Client Cryptography",
      desc: "Audited across all ingress & egress boundaries: Web Crypto PBKDF2 PIN, WebAuthn biometrics, AES-256-GCM backups, CSP, and sliding-window rate limiting.",
      bullets: [
        "App Lock: PBKDF2-HMAC-SHA256 (120k iterations + random salt) + WebAuthn Fingerprint/Face ID",
        "Encrypted Backups: Web Crypto AES-256-GCM (150k PBKDF2) + SHA-256 integrity checks",
        "Strict CSP, HSTS, COOP/CORP, API Rate Limiting (429), CSV Formula & https:// URL guards",
      ],
    },
    pt: {
      title: "04. Segurança em Profundidade & Criptografia no Aparelho",
      desc: "Auditado de ponta a ponta nas portas de entrada e saída: PIN PBKDF2, biometria WebAuthn, backup AES-256-GCM, CSP restritiva e Rate Limiting.",
      bullets: [
        "Bloqueio do App: PBKDF2-HMAC-SHA256 (120 mil iterações + salt) + Digital/Face ID WebAuthn",
        "Backups Criptografados: AES-256-GCM (150 mil PBKDF2) + verificação de integridade SHA-256",
        "CSP restritiva, HSTS, COOP/CORP, Rate Limiting (429), proteção anti-CSV Formula e URLs https://",
      ],
    },
    code: `// End-to-end encrypted backup using Web Crypto API (AES-256-GCM)
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: 150_000, hash: "SHA-256" },
  keyMaterial,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt", "decrypt"]
);
const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes);`,
  },
  drive: {
    en: {
      title: "05. 24/7 Google Drive Automation (Apps Script)",
      desc: "Time-driven Google Apps Script watcher scans an inbox Drive folder every 5 minutes, forwarding receipts, audio, OFX & CSV files over a SHA-256 timing-safe webhook.",
      bullets: [
        "Runs continuously on Google infrastructure at $0 hosting cost",
        "Webhook verified via SHA-256 digest + crypto.timingSafeEqual (no length leakage)",
        "Strict https:// URL validation and deduplication via drive_imports table",
      ],
    },
    pt: {
      title: "05. Automação 24h no Google Drive (Apps Script)",
      desc: "Rotina em Google Apps Script monitora a pasta MeuBolso/Entrada a cada 5 minutos e envia notas, áudios, OFX e CSV via webhook com proteção timing-safe.",
      bullets: [
        "Execução contínua na infraestrutura do Google com custo zero",
        "Segredo validado com digest SHA-256 + crypto.timingSafeEqual (sem vazar tamanho)",
        "Validação obrigatória de URLs https:// e bloqueio automático de duplicatas",
      ],
    },
    code: `// Timing-safe webhook validation (fixed-length SHA-256 digest)
export function safeCompareSecret(provided: string | null, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = crypto.createHash("sha256").update(provided, "utf8").digest();
  const b = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}`,
  },
};

const timelineData = [
  {
    ver: "v1.0 – v1.5",
    state: "done",
    en: {
      title: "Foundation, AI & Analytics",
      desc: "Multimodal Gemini ingestion, Google Drive 24/7 sync, AI Assistant, Dark Mode, Goals, Auto Rules & customizable Home.",
    },
    pt: {
      title: "Base, IA & Análises",
      desc: "Captura multimodal Gemini, Drive 24h, Assistente IA, Dark Mode, Caixinhas, Regras Auto e Home personalizável.",
    },
  },
  {
    ver: "v1.6 – v1.7",
    state: "done",
    en: {
      title: "Cards, Splits & Planning",
      desc: "Credit Cards + 6m Radar, Split Transactions, Third-Party WhatsApp billing, Menu Hub, Recurring, Category Caps & Calendar.",
    },
    pt: {
      title: "Cartões, Divisão & Rotina",
      desc: "Painel de Cartões + Radar 6m, Divisão de gastos, Terceiros WhatsApp, Menu Hub, Fixas, Tetos e Calendário.",
    },
  },
  {
    ver: "v1.8.0",
    state: "done",
    en: {
      title: "MyPocket Emerald Pulse",
      desc: "Full rebrand to MyPocket, adjustable neon glow, animated splash screen, customizable 4-slot floating dock & PT/EN.",
    },
    pt: {
      title: "MyPocket Emerald Pulse",
      desc: "Rebrand MyPocket, brilho neon ajustável, splash screen animada, dock flutuante personalizável e suporte PT/EN.",
    },
  },
  {
    ver: "v1.9 → v2.0.5",
    state: "done",
    en: {
      title: "Offline-First, DevSecOps, LGPD & Biometrics",
      desc: "IndexedDB offline queue (21 ops), HTTPS/CSRF/CORS middleware, magic-bytes upload validation, 0 npm audit vulns, LGPD & WCAG 2.1 AA, Biometrics-Only WebAuthn & 1-Click Import Rollback.",
    },
    pt: {
      title: "Offline-First, DevSecOps, LGPD & Biometria",
      desc: "Fila Offline IndexedDB (21 ops), middleware HTTPS/CSRF/CORS, magic bytes em uploads, 0 vulns npm, LGPD & WCAG 2.1 AA, Só Digital WebAuthn e Reversão de Anexos em 1 clique.",
    },
  },
  {
    ver: "v2.1.0",
    state: "done",
    en: {
      title: "Smart Card Closing, In-App Camera, Forecast & #Tags",
      desc: "Card prompt & auto closing-day billing in photo/audio/edit, in-app camera w/ review preview & zoom, 3–6m cashflow forecast + 'Can I Afford It?' simulator & free #tags.",
    },
    pt: {
      title: "Virada de Fatura, Câmera Interna, Fluxo 6m & #Tags",
      desc: "Cartão e virada automática de fatura na foto/áudio/edição, câmera interna com prévia e zoom, previsão 3–6m + simulador 'Cabe no Bolso?' e #tags livres.",
    },
  },
  {
    ver: "v2.2.0",
    state: "current",
    en: {
      title: "Phase 1 — Multi-User Approval, Drive OAuth & pt-BR Mask (Live)",
      desc: "Brazilian pt-BR currency mask across all 11 fields, self-signup + 1-tap admin approval queue, mandatory 1-click personal Google Drive OAuth (AES-256-GCM tokens) & 51 Vitest tests.",
    },
    pt: {
      title: "Fase 1 — Multi-usuário, Drive OAuth & Máscara pt-BR (Atual)",
      desc: "Máscara monetária pt-BR (1.522,59) em todos os 11 campos, cadastro com aprovação admin em 1 toque, onboarding obrigatório com Google Drive próprio via OAuth (AES-256-GCM) e 51 testes Vitest.",
    },
  },
  {
    ver: "v2.3.0",
    state: "upcoming",
    en: {
      title: "Phase 2 — Daily Intelligence & Receipt QR Scanner",
      desc: "'Safe-to-Spend' daily budget indicator on Home, Subscription & Vampire-Expense Radar (annual cost + price-hike alerts), and NFC-e receipt QR Code scanner inside the in-app camera.",
    },
    pt: {
      title: "Fase 2 — Inteligência Diária & QR Code NFC-e",
      desc: "Indicador 'Quanto posso gastar hoje?' na Home, Radar de Assinaturas & gastos recorrentes (custo anual + alerta de aumento) e leitor de QR Code de nota fiscal na Câmera Interna.",
    },
  },
  {
    ver: "v2.4.0",
    state: "upcoming",
    en: {
      title: "Phase 3 — Official Telegram Bot & Tax Pack",
      desc: "Official Telegram Bot (text, voice & receipt photo with inline confirm/card buttons linked per user) plus Annual Tax Deductibles summary with Drive receipt links.",
    },
    pt: {
      title: "Fase 3 — Bot Oficial no Telegram & Pacote IR",
      desc: "Bot oficial no Telegram (texto, áudio e foto com botões inline de confirmação e escolha de cartão por usuário) + resumo anual de dedutíveis para o Imposto de Renda com links dos comprovantes.",
    },
  },
  {
    ver: "v2.5.0",
    state: "upcoming",
    en: {
      title: "Phase 4 — Net Worth, Shared Family & Health Score",
      desc: "Multi-wallet accounts & Net Worth evolution, optional Shared Couple/Family workspace, and 0–100 Financial Health Score with optional savings challenges.",
    },
    pt: {
      title: "Fase 4 — Patrimônio, Família & Saúde Financeira",
      desc: "Contas, carteiras e evolução do Patrimônio Líquido, espaço compartilhado opcional (casal/família) e Índice de Saúde Financeira (0–100) com desafios opcionais.",
    },
  },
];

let currentLang = "en";
let currentStage = "pwa";
let currentScreen = "overview";
let currentFilter = "all";
let lightboxIndex = 0;
let filteredShots = [...screenshots];

function renderPhoneScreen() {
  const container = document.getElementById("phone-screen-content");
  if (!container) return;
  const pt = currentLang === "pt";

  if (currentScreen === "overview") {
    container.innerHTML = `
      <div class="alert-pill">
        <span>🔔 ${pt ? "Nubank fecha em 2 dias (dia 15)" : "Nubank closes in 2 days (15th)"}</span>
        <strong>${pt ? "Ver" : "View"}</strong>
      </div>
      <div class="balance-card">
        <div class="balance-lbl">${pt ? "Saldo do mês (demo)" : "Monthly balance (demo)"}</div>
        <div class="balance-num">R$ 2.658,45</div>
        <div class="balance-split">
          <span>${pt ? "Receitas" : "Income"}: <strong>+R$ 5.200</strong></span>
          <span>${pt ? "Despesas" : "Spent"}: <strong>-R$ 2.541</strong></span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row">
          <div>
            <div class="tx-title">Supermercado Assaí</div>
            <div class="tx-sub">${pt ? "Câmera Eco RAM • 148 KB" : "Eco-RAM Camera • 148 KB"}</div>
          </div>
          <span class="tx-amt">-R$ 248,90</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">Farmácia Drogasil (Mãe)</div>
            <div class="tx-sub">${pt ? "Terceiros • Cobrança WhatsApp" : "Third-party • WhatsApp billing"}</div>
          </div>
          <span class="tx-amt" style="color:#fbbf24">R$ 142,50</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">${pt ? "Comprovante Pix (Compartilhado)" : "Pix Receipt (Share Target)"}</div>
            <div class="tx-sub">${pt ? "Recebido direto do Android" : "Shared from Android gallery"}</div>
          </div>
          <span class="tx-amt">-R$ 42,90</span>
        </div>
      </div>
    `;
  } else if (currentScreen === "closing") {
    container.innerHTML = `
      <div class="balance-card">
        <div class="balance-lbl">🧠 ${pt ? "Fechamento IA • Dez 2026" : "AI Closing • Dec 2026"}</div>
        <div class="balance-num">${pt ? "51% reservado" : "51% saved"}</div>
        <div class="balance-split">
          <span>${pt ? "vs mês ant." : "vs last mo."}: <strong>-11%</strong></span>
          <span>${pt ? "Próx. mês" : "Next mo."}: <strong>R$ 1.944</strong></span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row">
          <div>
            <div class="tx-title">✅ ${pt ? "Destaque positivo" : "Highlight"}</div>
            <div class="tx-sub">${pt ? "Alimentação caiu R$ 184 vs Nov." : "Dining dropped R$ 184 vs Nov."}</div>
          </div>
          <span class="tx-amt" style="color:var(--accent-bright)">-18%</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">⚠️ ${pt ? "Ponto de atenção" : "Watch out"}</div>
            <div class="tx-sub">${pt ? "Compras passou 7% do teto." : "Shopping is 7% over cap."}</div>
          </div>
          <span class="tx-amt" style="color:#fb7185">107%</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">🔮 ${pt ? "Projeção Jan/27" : "Jan/27 Forecast"}</div>
            <div class="tx-sub">${pt ? "Parcelas + fixas já mapeadas" : "Installments + recurring mapped"}</div>
          </div>
          <span class="tx-amt">R$ 1.944</span>
        </div>
      </div>
    `;
  } else if (currentScreen === "cards") {
    container.innerHTML = `
      <div class="balance-card" style="background:linear-gradient(145deg,#3b1d6c,#111827);border-color:rgba(167,139,250,0.4)">
        <div class="balance-lbl" style="color:#ddd6fe">NUBANK • ${pt ? "Fatura real" : "Real statement"}</div>
        <div class="balance-num">R$ 930,50</div>
        <div class="progress-track"><div class="progress-fill" style="width: 21%"></div></div>
        <div class="balance-split" style="margin-top: 8px;">
          <span>${pt ? "Meus: R$ 723" : "Mine: R$ 723"}</span>
          <span>${pt ? "Terceiros: R$ 207" : "Others: R$ 207"}</span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row" style="border-color:rgba(0,245,155,0.35);background:rgba(0,245,155,0.08)">
          <div>
            <div class="tx-title" style="color:var(--accent-bright)">✓ ${pt ? "Pagar fatura em 1 clique" : "1-Tap Pay Statement"}</div>
            <div class="tx-sub">${pt ? "Marca todos os itens (com desfazer)" : "Marks all items paid (undoable)"}</div>
          </div>
          <span class="tx-amt" style="color:var(--accent-bright)">OK</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">${pt ? "Radar Jan/27 • Fev/27" : "Radar Jan/27 • Feb/27"}</div>
            <div class="tx-sub">${pt ? "Parcelas futuras projetadas" : "Future installments projected"}</div>
          </div>
          <span class="tx-amt">R$ 639,80</span>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="balance-card">
        <div class="balance-lbl">🛡️ ${pt ? "Segurança v2.2.0" : "v2.2.0 Security"}</div>
        <div class="balance-num" style="font-size:1.25rem">${pt ? "Offline + Biometria" : "Offline + Biometrics"}</div>
        <div class="balance-split">
          <span>WebAuthn: <strong>OK</strong></span>
          <span>AES-256: <strong>GCM</strong></span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row">
          <div>
            <div class="tx-title">🧬 ${pt ? "Digital / Face ID + PIN" : "Fingerprint / Face ID + PIN"}</div>
            <div class="tx-sub">PBKDF2-SHA256 • 120k iter.</div>
          </div>
          <span class="tx-amt" style="color:var(--accent-bright)">ON</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">📶 ${pt ? "Cofre Offline IndexedDB" : "Offline IndexedDB Vault"}</div>
            <div class="tx-sub">${pt ? "Abre e lança sem internet" : "Opens & logs without internet"}</div>
          </div>
          <span class="tx-amt" style="color:var(--accent-bright)">SW v2</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">🔒 ${pt ? "5 APIs + CSP + Rate Limit" : "5 APIs + CSP + Rate Limit"}</div>
            <div class="tx-sub">JWT + Owner Lock + RLS</div>
          </div>
          <span class="tx-amt" style="color:var(--accent-bright)">401 ✓</span>
        </div>
      </div>
    `;
  }
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  filteredShots =
    currentFilter === "all"
      ? [...screenshots]
      : screenshots.filter((s) => s.cat === currentFilter);

  grid.innerHTML = filteredShots
    .map((shot, idx) => {
      const meta = shot[currentLang];
      return `
        <button type="button" class="shot-card" data-shot-idx="${idx}">
          <div class="shot-bezel">
            <img src="${shot.file}" alt="${meta.title}" loading="lazy" />
          </div>
          <div class="shot-meta">
            <h3>${meta.title}</h3>
            <p>${meta.desc}</p>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".shot-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.getAttribute("data-shot-idx") || 0);
      openLightbox(idx);
    });
  });
}

function openLightbox(idx) {
  lightboxIndex = idx;
  updateLightboxContent();
  const lb = document.getElementById("lightbox");
  if (lb) lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb) lb.hidden = true;
  document.body.style.overflow = "";
}

function updateLightboxContent() {
  const shot = filteredShots[lightboxIndex];
  if (!shot) return;
  const meta = shot[currentLang];
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");
  if (img) {
    img.src = shot.file;
    img.alt = meta.title;
  }
  if (title) title.textContent = meta.title;
  if (desc) desc.textContent = meta.desc;
}

function renderStageDetail() {
  const target = document.getElementById("stage-detail");
  if (!target) return;
  const stage = stages[currentStage];
  const localized = stage[currentLang];

  target.innerHTML = `
    <div>
      <h3>${localized.title}</h3>
      <p>${localized.desc}</p>
      <ul class="stage-bullets">
        ${localized.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>
    <pre class="stage-code"><code>${stage.code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
  `;
}

function renderTimeline() {
  const container = document.getElementById("timeline-list");
  if (!container) return;
  container.innerHTML = timelineData
    .map((item) => {
      const loc = item[currentLang];
      return `
        <article class="tl-item ${item.state}">
          <span class="tl-ver">${item.ver}</span>
          <div class="tl-title">${loc.title}</div>
          <p class="tl-desc">${loc.desc}</p>
        </article>
      `;
    })
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title =
    lang === "pt"
      ? "MyPocket v2.2.0 — Smart Finance PWA | Arquitetura & Estudo de Caso"
      : "MyPocket v2.2.0 — Smart Finance PWA | Architecture & Case Study";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && copy[lang][key]) {
      el.textContent = copy[lang][key];
    }
  });

  const extractorUrl =
    lang === "pt"
      ? "https://murillodejesus.github.io/gemini-structured-extractor/?lang=pt"
      : "https://murillodejesus.github.io/gemini-structured-extractor/";
  const navLink = document.getElementById("extractor-nav-link");
  const footerLink = document.getElementById("extractor-footer-link");
  if (navLink) navLink.setAttribute("href", extractorUrl);
  if (footerLink) footerLink.setAttribute("href", extractorUrl);

  document.getElementById("lang-en")?.classList.toggle("active", lang === "en");
  document.getElementById("lang-pt")?.classList.toggle("active", lang === "pt");
  renderStageDetail();
  renderPhoneScreen();
  renderGallery();
  renderTimeline();
}

document.querySelectorAll(".lang-toggle button").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang || "en");
  });
});

document.querySelectorAll(".pipeline-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentStage = btn.dataset.stage || "pwa";
    document.querySelectorAll(".pipeline-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderStageDetail();
  });
});

document.querySelectorAll(".phone-tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentScreen = btn.dataset.screen || "overview";
    document.querySelectorAll(".phone-tabs button").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderPhoneScreen();
  });
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter || "all";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderGallery();
  });
});

document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev")?.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex - 1 + filteredShots.length) % filteredShots.length;
  updateLightboxContent();
});
document.getElementById("lightbox-next")?.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % filteredShots.length;
  updateLightboxContent();
});
document.addEventListener("keydown", (e) => {
  const lb = document.getElementById("lightbox");
  if (!lb || lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    lightboxIndex = (lightboxIndex - 1 + filteredShots.length) % filteredShots.length;
    updateLightboxContent();
  }
  if (e.key === "ArrowRight") {
    lightboxIndex = (lightboxIndex + 1) % filteredShots.length;
    updateLightboxContent();
  }
});

// Respect ?lang=pt / ?lang=en URL param, fallback to browser language
function getInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
  if (param === "pt" || param === "pt-br") return "pt";
  if (param === "en") return "en";
  return typeof navigator !== "undefined" &&
    navigator.language?.toLowerCase().startsWith("pt")
    ? "pt"
    : "en";
}
applyLanguage(getInitialLang());
