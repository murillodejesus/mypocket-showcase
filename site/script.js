const copy = {
  en: {
    versionTag: "v1.8+ Case Study",
    githubRepo: "GitHub Repo",
    tryExtractor: "Try Gemini Extractor",
    eyebrow: "PERSONAL PRODUCT CASE STUDY • PRIVATE PRODUCTION REPO",
    heroTitle: "Smart Finance PWA engineered for zero-friction daily tracking",
    heroLead:
      "MyPocket combines handcrafted full-stack engineering (Next.js 15, TypeScript, Supabase RLS) with direct Gemini API integration to extract structured financial records from receipts, voice notes, OFX, and CSV files — automatically.",
    m1: "Input channels (Receipts, Audio, OFX, CSV)",
    m2: "Google Drive automation via Apps Script",
    m3: "PostgreSQL row-level user isolation",
    aiClarityTitle: "How AI is used here:",
    aiClarityBody:
      "AI is integrated strictly through the Gemini API as an in-app feature for structured data extraction and financial insights — the codebase is handcrafted, not AI-generated.",
    phoneMonth: "Apr 2026",
    tabOverview: "Overview",
    tabAi: "Gemini API",
    tabCards: "Cards & Splits",
    archTitle: "Interactive Architecture Explorer",
    archSubtitle:
      "Select any stage of the production pipeline to inspect its responsibilities and real engineering patterns.",
    stepPwa: "Next.js 15 PWA",
    stepGemini: "Gemini API Layer",
    stepSupabase: "Supabase Auth & RLS",
    stepDrive: "Apps Script 24/7 Sync",
    featTitle: "Core Product Capabilities",
    featSubtitle: "Designed around real daily financial workflows on mobile first.",
    f1Title: "Multimodal Structured Extraction",
    f1Body:
      "Sends receipts, short audio transcripts, OFX statements, and CSV exports through a Gemini API JSON schema pipeline, returning validated amounts, dates, merchants, and categories.",
    f2Title: "Credit Cards & Installment Cycles",
    f2Body:
      "Tracks multiple credit cards with closing/due dates, monthly statement forecasts, and automatic installment projection across upcoming billing periods.",
    f3Title: "Expense Splitting & Third-Party Control",
    f3Body:
      "Splits shared purchases cleanly and keeps running balances for third parties, separating personal net spend from reimbursable amounts.",
    f4Title: "24/7 Google Drive Automation",
    f4Body:
      "Google Apps Script triggers watch an inbox folder in Google Drive, automatically pushing newly uploaded statements and receipts into MyPocket without manual uploads.",
    footerLoc: "São Bento do Sul, SC, Brazil",
    footerGithub: "GitHub Profile",
    footerExtractor: "Gemini Extractor Demo",
  },
  pt: {
    versionTag: "v1.8+ Estudo de Caso",
    githubRepo: "Repositório GitHub",
    tryExtractor: "Testar Gemini Extractor",
    eyebrow: "CASE STUDY DE PRODUTO AUTORAL • REPOSITÓRIO DE PRODUÇÃO PRIVADO",
    heroTitle: "PWA de Finanças Inteligentes feito para uso diário sem atrito",
    heroLead:
      "O MyPocket une desenvolvimento full-stack autoral (Next.js 15, TypeScript, Supabase RLS) com integração direta da Gemini API para extrair lançamentos estruturados de notas fiscais, áudios, OFX e CSV automaticamente.",
    m1: "Canais de entrada (Notas, Áudio, OFX, CSV)",
    m2: "Automação 24h no Google Drive via Apps Script",
    m3: "Isolamento por usuário no PostgreSQL (RLS)",
    aiClarityTitle: "Como a IA é usada aqui:",
    aiClarityBody:
      "A IA entra exclusivamente via integração da Gemini API como funcionalidade do aplicativo (extração estruturada de dados e assistente) — o código é autoral, não gerado por IA.",
    phoneMonth: "Abr 2026",
    tabOverview: "Visão Geral",
    tabAi: "Gemini API",
    tabCards: "Cartões",
    archTitle: "Explorador Interativo de Arquitetura",
    archSubtitle:
      "Clique em qualquer etapa da arquitetura para inspecionar suas responsabilidades e padrões reais de engenharia.",
    stepPwa: "PWA Next.js 15",
    stepGemini: "Camada Gemini API",
    stepSupabase: "Supabase Auth & RLS",
    stepDrive: "Sync 24h Apps Script",
    featTitle: "Principais Funcionalidades",
    featSubtitle: "Projetado com foco mobile-first para o controle financeiro real do dia a dia.",
    f1Title: "Extração Estruturada Multimodal",
    f1Body:
      "Envia notas fiscais, transcrições de áudio, extratos OFX e arquivos CSV por um pipeline com schema JSON na Gemini API, retornando valores, datas, estabelecimentos e categorias validados.",
    f2Title: "Cartões de Crédito e Parcelamentos",
    f2Body:
      "Acompanha múltiplos cartões com datas de fechamento e vencimento, previsão de fatura mensal e projeção automática de parcelas nos meses seguintes.",
    f3Title: "Divisão de Gastos e Terceiros",
    f3Body:
      "Divide compras compartilhadas e mantém o saldo de terceiros organizado, separando o gasto pessoal líquido dos valores reembolsáveis.",
    f4Title: "Automação 24h no Google Drive",
    f4Body:
      "Gatilhos em Google Apps Script monitoram uma pasta no Google Drive e enviam novos extratos e comprovantes automaticamente para o MyPocket.",
    footerLoc: "São Bento do Sul, SC, Brasil",
    footerGithub: "Perfil no GitHub",
    footerExtractor: "Demo Gemini Extractor",
  },
};

const stages = {
  pwa: {
    en: {
      title: "01. Mobile-First Next.js 15 PWA",
      desc: "App Router interface optimized for one-handed mobile usage, installable on Android and iOS home screens with instant visual feedback.",
      bullets: [
        "Strongly-typed TypeScript components and server actions",
        "Responsive dark-neon UI built with Tailwind CSS",
        "Dedicated views for overview, credit cards, splits, and third-party balances",
      ],
    },
    pt: {
      title: "01. PWA Mobile-First em Next.js 15",
      desc: "Interface em App Router otimizada para uso diário no celular, instalável na tela inicial com navegação rápida.",
      bullets: [
        "Componentes e fluxos de dados fortemente tipados em TypeScript",
        "Interface dark neon responsiva construída com Tailwind CSS",
        "Telas dedicadas para visão geral, cartões, divisão de gastos e terceiros",
      ],
    },
    code: `// Normalized domain contract shared across UI & API layers
export interface FinancialTransaction {
  id: string;
  userId: string;
  merchant: string;
  amount: number;
  occurredAt: string; // YYYY-MM-DD
  category: string;
  source: "manual" | "receipt_api" | "audio_api" | "ofx" | "csv";
  cardId?: string;
  installment?: { current: number; total: number };
}`,
  },
  gemini: {
    en: {
      title: "02. Gemini API Structured Extraction Layer",
      desc: "Calls the Gemini API with strict JSON responseSchema contracts so unstructured receipts and voice notes become reliable database rows.",
      bullets: [
        "Structured JSON output mode (responseMimeType: application/json)",
        "Runtime TypeScript validation before any database write",
        "Powers both ingestion (receipts/audio) and the in-app financial assistant",
      ],
    },
    pt: {
      title: "02. Camada de Extração Estruturada via Gemini API",
      desc: "Consome a Gemini API com contratos estritos de responseSchema em JSON para transformar notas e áudios em registros confiáveis.",
      bullets: [
        "Modo de saída estruturada (responseMimeType: application/json)",
        "Validação em TypeScript antes de persistir no banco",
        "Alimenta tanto a leitura automática quanto o assistente financeiro integrado",
      ],
    },
    code: `// Gemini API request enforcing strict structured JSON output
const requestBody = {
  contents: [{ role: "user", parts: [receiptOrAudioPart] }],
  generationConfig: {
    temperature: 0.1,
    responseMimeType: "application/json",
    responseSchema: TRANSACTION_RESPONSE_SCHEMA,
  },
};`,
  },
  supabase: {
    en: {
      title: "03. Supabase Auth & PostgreSQL Row Level Security",
      desc: "Authentication and fine-grained authorization enforced directly in PostgreSQL so every user only reads and mutates their own records.",
      bullets: [
        "Zero trust in client-supplied user IDs — verified via auth.uid()",
        "Relational schema linking transactions, credit cards, and split ledgers",
        "Predictable query performance with indexed date & card columns",
      ],
    },
    pt: {
      title: "03. Supabase Auth & Row Level Security no PostgreSQL",
      desc: "Autenticação e isolamento de dados garantidos diretamente no motor do PostgreSQL para cada usuário.",
      bullets: [
        "Políticas RLS baseadas em auth.uid() sem confiar em IDs enviados pelo cliente",
        "Modelagem relacional entre transações, cartões, faturas e terceiros",
        "Consultas rápidas com índices por data, usuário e cartão",
      ],
    },
    code: `-- PostgreSQL Row Level Security policy
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "isolate_user_transactions"
  ON transactions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);`,
  },
  drive: {
    en: {
      title: "04. 24/7 Google Drive Automation (Apps Script)",
      desc: "Time-driven Google Apps Script job monitors an inbox Drive folder and automatically ingests new receipts, OFX, and CSV files.",
      bullets: [
        "Runs continuously on Google's infrastructure at $0 hosting cost",
        "Deduplicates files and moves processed uploads to an archive folder",
        "Sends authenticated webhook payloads directly into the MyPocket pipeline",
      ],
    },
    pt: {
      title: "04. Automação 24h no Google Drive (Apps Script)",
      desc: "Rotina agendada em Google Apps Script monitora uma pasta de entrada no Drive e processa novos comprovantes, OFX e CSV automaticamente.",
      bullets: [
        "Execução contínua na infraestrutura do Google com custo zero",
        "Evita duplicidades e arquiva arquivos já importados",
        "Envia payloads autenticados diretamente para o pipeline do MyPocket",
      ],
    },
    code: `// Google Apps Script scheduled inbox watcher
function syncDriveInbox() {
  const inbox = DriveApp.getFolderById(INBOX_FOLDER_ID);
  const files = inbox.getFiles();
  while (files.hasNext()) {
    const file = files.next();
    sendToMyPocketIngestionApi(file);
    file.moveTo(DriveApp.getFolderById(PROCESSED_FOLDER_ID));
  }
}`,
  },
};

function getInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "pt" || param === "pt-br") return "pt";
  return "en";
}

let currentLang = getInitialLang();
let currentStage = "pwa";
let currentScreen = "overview";

function renderPhoneScreen() {
  const container = document.getElementById("phone-screen-content");
  if (!container) return;

  if (currentScreen === "overview") {
    container.innerHTML = `
      <div class="balance-card">
        <div class="balance-lbl">${currentLang === "pt" ? "Saldo disponível (simulado)" : "Available balance (demo)"}</div>
        <div class="balance-num">R$ 4.280,50</div>
        <div class="balance-split">
          <span>${currentLang === "pt" ? "Entradas" : "Income"}: <strong>+R$ 6.800</strong></span>
          <span>${currentLang === "pt" ? "Saídas" : "Expenses"}: <strong>-R$ 2.519</strong></span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row">
          <div>
            <div class="tx-title">Supermercado Central</div>
            <div class="tx-sub">${currentLang === "pt" ? "Via Gemini API • Nota fiscal" : "Via Gemini API • Receipt"}</div>
          </div>
          <span class="tx-amt">-R$ 79,90</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">Posto Serra Verde</div>
            <div class="tx-sub">${currentLang === "pt" ? "Via Gemini API • Áudio" : "Via Gemini API • Voice note"}</div>
          </div>
          <span class="tx-amt">-R$ 180,00</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">Nubank OFX Import</div>
            <div class="tx-sub">${currentLang === "pt" ? "Google Drive Sync 24h" : "Google Drive 24h Sync"}</div>
          </div>
          <span class="tx-amt">-R$ 42,90</span>
        </div>
      </div>
    `;
  } else if (currentScreen === "ingestion") {
    container.innerHTML = `
      <div class="tx-row">
        <div>
          <div class="tx-title">${currentLang === "pt" ? "Entrada: Nota NFC-e / Áudio" : "Input: Receipt / Voice Note"}</div>
          <div class="tx-sub">gemini-2.5-flash • responseSchema</div>
        </div>
        <span class="tx-amt" style="color: var(--accent-bright)">JSON OK</span>
      </div>
      <pre class="mini-json">{
  "merchant": "Supermercado Central",
  "date": "2026-04-12",
  "currency": "BRL",
  "totalAmount": 79.9,
  "category": "Groceries",
  "paymentMethod": "Credit Card",
  "validatedByRLS": true
}</pre>
      <div class="tx-sub" style="padding: 2px 4px;">
        ${
          currentLang === "pt"
            ? "Extraído via integração da Gemini API e validado em TypeScript antes de gravar no Supabase."
            : "Extracted via Gemini API integration and validated in TypeScript before saving to Supabase."
        }
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="balance-card">
        <div class="balance-lbl">${currentLang === "pt" ? "Fatura atual • Cartão Principal" : "Current statement • Primary Card"}</div>
        <div class="balance-num">R$ 1.420,00</div>
        <div class="progress-track"><div class="progress-fill" style="width: 58%"></div></div>
        <div class="balance-split" style="margin-top: 8px;">
          <span>${currentLang === "pt" ? "Fecha dia 25" : "Closes on 25th"}</span>
          <span>${currentLang === "pt" ? "58% do limite" : "58% of budget"}</span>
        </div>
      </div>
      <div class="tx-list">
        <div class="tx-row">
          <div>
            <div class="tx-title">${currentLang === "pt" ? "Jantar compartilhado (50/50)" : "Shared dinner (50/50 split)"}</div>
            <div class="tx-sub">${currentLang === "pt" ? "Terceiros a receber: R$ 65,00" : "Third-party receivable: R$ 65.00"}</div>
          </div>
          <span class="tx-amt">R$ 130,00</span>
        </div>
        <div class="tx-row">
          <div>
            <div class="tx-title">${currentLang === "pt" ? "Monitor Ultrawide (3/6)" : "Ultrawide Monitor (3/6)"}</div>
            <div class="tx-sub">${currentLang === "pt" ? "Parcela projetada automaticamente" : "Auto-projected installment"}</div>
          </div>
          <span class="tx-amt">R$ 249,90</span>
        </div>
      </div>
    `;
  }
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

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title =
    lang === "pt"
      ? "MyPocket — Smart Finance PWA | Arquitetura & Estudo de Caso"
      : "MyPocket — Smart Finance PWA | Architecture & Case Study";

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

applyLanguage(currentLang);
