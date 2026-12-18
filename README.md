<details>
<summary>🇧🇷 <strong>Ler este Case Study em Português (PT-BR)</strong> — clique para expandir</summary>

<br />

## 💚 MyPocket `v2.0.5` — Smart Finance PWA (Case Study & Arquitetura)

Este repositório é o **showcase público de arquitetura, segurança e produto** do **MyPocket (`v2.0.5`)** — um aplicativo pessoal **Offline-First e Mobile-First (PWA)** de controle financeiro inteligente construído em **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), Gemini API, WebAuthn, Vitest e Google Apps Script**.

🌐 **Página Interativa do Showcase (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/

> 🔒 **Por que este repositório não contém o código-fonte completo?**  
> O MyPocket é um produto pessoal em uso real e evolução contínua; o código de produção permanece privado. Este showcase documenta a arquitetura, decisões de engenharia, políticas de segurança (RLS + criptografia), galeria real de telas e o fluxo de integração da **Gemini API**.

### O que há de mais recente na `v2.0.5`
- **🛡️ Hardening DevSecOps Completo (Novo na `v2.0.5`):** `middleware.ts` com redirect HTTPS (`308`), proteção contra **CSRF** (`Origin` + `Sec-Fetch-Site`) e **CORS** estrito, validação real de **Magic Bytes** em uploads, monitoramento `[SECURITY]` com IP anonimizado, rate limit em todas as 7 rotas, fluxo de redefinição de senha com expiração (`/auth/reset-password`), `productionBrowserSourceMaps: false`, `search_path` fixo no PostgreSQL e **`0` vulnerabilidades no `npm audit`**.
- **⚖️ Conformidade LGPD, Termos, Cookies & Acessibilidade WCAG 2.1 AA (`v2.0.4`):** páginas públicas `/privacidade`, `/termos`, `/cookies` e `/licencas`, banner e preferências de cookies/armazenamento local, declaração de marcas registradas de terceiros, contraste AA, zoom mobile liberado, foco de teclado (`:focus-visible`, `Escape` nos 17 modais, `htmlFor`/`id` em 100% dos formulários e `aria-label` em 100% dos botões só-ícone).
- **🧬 Modo Só Impressão Digital / Face ID + Proteção no Seletor de Arquivos (`v2.0.3`):** ative a biometria WebAuthn em 1 toque sem precisar criar PIN (otimizada para Android com `residentKey: "discouraged"`), com tela dedicada de desbloqueio direto pela digital e guarda de auto-bloqueio para não perder arquivos ao importar `.OFX`, `.CSV` ou fotos.
- **↺ Histórico de Importações & Reversão em 1 Clique (`v2.0.2`):** registra cada `.OFX`, `.CSV`, foto ou áudio importado com prévia dos itens, toast imediato **Desfazer**, reversão segura do lote inteiro (liberando duplicatas), detecção automática de lotes anteriores e botão **Restaurar** na sessão.
- **💳 Gerador Automático de Parcelas Futuras (`v2.0.1`):** no lançamento manual, cria automaticamente as parcelas restantes nos próximos meses com escolha entre valor *Da parcela* ou *Total da compra* (centavos exatos) e datas deslocadas com segurança.
- **📶 Fila Offline nas Entidades Secundárias:** 21 operações FIFO no IndexedDB cobrindo lançamentos, orçamento mensal, cartões, pessoas, reembolsos de terceiros, caixinhas/metas, regras automáticas, recorrentes, tetos de categoria e lotes de importação.
- **🧱 Arquitetura Modular + Suíte Vitest:** hooks dedicados (`useAppLock`, `useVersionGuard`, `useDialogA11y`) + **37 testes automatizados** validando magic bytes, CSRF/CORS, conformidade/cookies, histórico de importações, parcelas, parsers OFX/CSV/texto, fuso horário, auto-bloqueio seguro, anti-CSV/URL injection, backups AES-256-GCM, PIN PBKDF2 e alertas inteligentes.
- **🔔 Alertas Inteligentes, Fechamento IA & Busca Global (`v2.0.0`):** avisos de vencimentos/cartões/tetos ≥ 80%, fechamento mensal com Gemini IA + projeção do próximo mês e busca instantânea em todo o histórico.
- **📸 Câmera Leve Eco-RAM & Web Share Target:** câmera integrada no PWA (elimina falta de memória no Android) + compartilhamento direto de prints de Pix, PDFs e CSV pelo menu Compartilhar do celular.
- **🧬 Biometria WebAuthn, PIN PBKDF2 & Backup AES-256-GCM:** desbloqueio por Digital/Face ID + PIN criptografado (120 mil iterações), botão **Pagar Fatura** em 1 clique e backups completos criptografados.
- **🛡️ Blindagem de Segurança E/S:** CSP restritiva, Rate Limiting em todas as APIs, JWT + trava de proprietário, webhook SHA-256 `timingSafeEqual`, proteção anti-CSV Formula Injection e 11 tabelas com **Row Level Security (RLS)**.

---

</details>

# 💚 MyPocket `v2.0.5` — Smart Finance PWA (Architecture & Case Study)

![Version](https://img.shields.io/badge/version-v2.0.5-00f59b?style=for-the-badge&labelColor=0b1322)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini-Multimodal%20API-4285F4?style=for-the-badge&logo=google)
![Offline PWA](https://img.shields.io/badge/PWA-Offline--First-065f46?style=for-the-badge)

Public product & engineering showcase for **MyPocket (`v2.0.5`)** — an **Offline-First, mobile-first Progressive Web App (PWA)** for smart financial management built with **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), IndexedDB, WebAuthn, Vitest, Google Gemini API, and Google Apps Script**.

🌐 **Interactive Showcase & Screenshot Gallery (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/  
🧪 **Live Companion Demo (Open-Source Gemini Extraction Workbench):** https://github.com/murillodejesus/gemini-structured-extractor

> 🔒 **Repository Note:** MyPocket is an active personal product in continuous evolution (`v1.0` → `v2.0.5`), so its production source code remains private. This showcase documents its system architecture, security engineering, real demo screenshots, and AI integration patterns.

---

## 📱 Real App Screens (Emerald Pulse Dark Neon)

<p align="center">
  <table>
    <tr>
      <td align="center"><strong>💚 Interactive Home</strong></td>
      <td align="center"><strong>➕ Quick Capture</strong></td>
      <td align="center"><strong>💳 Cards &amp; Radar</strong></td>
      <td align="center"><strong>✂️ Split Expenses</strong></td>
    </tr>
    <tr>
      <td><img src="site/screenshots/home.png" alt="MyPocket Home Screen" width="200" /></td>
      <td><img src="site/screenshots/quick-capture.png" alt="MyPocket Quick Capture Menu" width="200" /></td>
      <td><img src="site/screenshots/cards.png" alt="Credit Cards & Future Installments Radar" width="200" /></td>
      <td><img src="site/screenshots/splits.png" alt="Smart Expense Splitting" width="200" /></td>
    </tr>
    <tr>
      <td align="center"><strong>🤝 Third-Party Billing</strong></td>
      <td align="center"><strong>📅 Multi-Month Calendar</strong></td>
      <td align="center"><strong>🎯 Category Caps</strong></td>
      <td align="center"><strong>🎛️ Custom Dock &amp; Glow</strong></td>
    </tr>
    <tr>
      <td><img src="site/screenshots/third-party.png" alt="Third-Party Reimbursements" width="200" /></td>
      <td><img src="site/screenshots/calendar.png" alt="Interactive Financial Calendar" width="200" /></td>
      <td><img src="site/screenshots/budgets.png" alt="Category Spending Caps" width="200" /></td>
      <td><img src="site/screenshots/dock-settings.png" alt="Customizable Dock & Neon Settings" width="200" /></td>
    </tr>
  </table>
</p>

*(See all **11 full-resolution screens** with interactive zoom & EN/PT-BR switcher on the [live GitHub Pages showcase](https://murillodejesus.github.io/mypocket-showcase/#screenshots).)*

---

## ✨ Highlights (`v2.0` → `v2.0.5`)

- **🛡️ DevSecOps Hardening (New in `v2.0.5`):** `middleware.ts` with HTTPS redirect (`308`), strict **CORS** & **CSRF** (`Origin` + `Sec-Fetch-Site`) blocking, binary **Magic Bytes** validation on uploads, structured `[SECURITY]` event logging with anonymized IPs, universal rate limiting across all 7 routes, expiring single-use password reset flow (`/auth/reset-password`), `productionBrowserSourceMaps: false`, hardened PostgreSQL `search_path`, and **`0` npm audit vulnerabilities**.
- **⚖️ LGPD Legal Compliance & WCAG 2.1 AA Accessibility (`v2.0.4`):** Dedicated public pages (`/privacidade`, `/termos`, `/cookies`, `/licencas`), Cookie & Local Storage consent banner, third-party licenses & trademark disclaimer, WCAG AA contrast, unlocked mobile pinch-zoom, `:focus-visible`, `Escape` across all 17 modals, `htmlFor`/`id` on 100% of forms, and `aria-label` on 100% of icon buttons.
- **🧬 Biometrics-Only WebAuthn Lock & File-Picker Guard (`v2.0.3`):** Standalone Fingerprint/Face ID unlock (no PIN required, Android-hardened with `residentKey: "discouraged"`), dedicated biometric unlock screen, and automatic lock suspension during native file pickers so `.OFX`/`.CSV`/photo imports are never interrupted.
- **↺ Import History & 1-Click Attachment Rollback (`v2.0.2`):** Tracks every `.OFX`, `.CSV`, receipt photo & audio import with item preview, instant Undo toast, safe batch rollback (freeing duplicate IDs), legacy batch detection, session restore, offline support & optional `import_batches` RLS table.
- **💳 Automatic Future Installments Generator (`v2.0.1`):** Manual installment capture auto-generates remaining monthly entries with *Per-Installment* vs. *Total Purchase* exact cent rounding and safe end-of-month date shifting.
- **📶 Offline-First Queue Across All Entities:** Service Worker shell caching + Persistent IndexedDB vault + 21 FIFO queue ops cover transactions, budgets, credit cards, people, third-party reimbursements, savings goals, auto rules, recurring rules, category caps, and import batches — auto-syncing once back online.
- **🧱 Modular Architecture & Vitest Suite:** Dedicated hooks (`useAppLock`, `useVersionGuard`, `useDialogA11y`) and shared pure modules backed by **37 automated Vitest unit tests** covering magic bytes, CSRF/CORS, legal/cookies, import history, installments, OFX/CSV/text parsers, timezone billing month, file-picker lock guard, CSV/URL guards, AES-256-GCM backups, PBKDF2 PIN lockout, and smart alerts.

---

## 🏗️ System Architecture (`v2.0.5`)

```mermaid
flowchart TB
    User["Mobile / Desktop PWA<br/>(Next.js 15 + Service Worker + IndexedDB Vault)"]

    subgraph Capture["Multimodal & Automated Ingestion"]
        Cam["Eco-RAM Camera / Voice / Android Share Target"]
        BankFiles["Brazilian OFX & CSV Parsers"]
        DriveWatch["Google Apps Script<br/>(24/7 Drive Watcher — SHA-256 Webhook)"]
    end

    subgraph Security["Defense-in-Depth Security Layer"]
        Lock["WebAuthn Biometrics + PBKDF2 PIN + AES-256 Backups"]
        ApiGuard["JWT Owner-Lock + Rate Limiting (429) + CSP/HSTS"]
    end

    subgraph AI["AI API Integration Layer"]
        Gemini["Google Gemini API<br/>(Structured JSON Extraction, Assistant & Monthly Closing)"]
    end

    subgraph Backend["Data Layer (Supabase)"]
        PG["PostgreSQL + Row Level Security (11 Tables)"]
    end

    User --> Lock
    User --> Cam
    User --> BankFiles
    Cam --> ApiGuard
    BankFiles --> ApiGuard
    DriveWatch --> ApiGuard
    ApiGuard --> Gemini
    Gemini --> PG
    User <-->|"Online Sync / Offline Queue"| PG
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & Offline PWA** | `Next.js 15` · `React 19` · `TypeScript` · `Tailwind CSS` · `Service Worker` · `IndexedDB` · `Web Share Target` |
| **Security & Crypto** | `WebAuthn (Face ID / Fingerprint)` · `Web Crypto (PBKDF2 / AES-256-GCM / SHA-256)` · `CSP` · `Rate Limiting` |
| **Backend & Database** | `PostgreSQL` · `Supabase Auth (JWT)` · `Row Level Security (RLS)` |
| **AI & Automation** | `Google Gemini API (Multimodal & JSON Schema)` · `Google Apps Script (24/7 Drive)` · `OFX / CSV Parsers` |
| **Quality & Deployment** | `Vitest (37 Unit Tests)` · `0 npm audit vulns` · `Vercel` · `GitHub Actions` · `GitHub Pages` |

---

Built by **[Murillo de Jesus](https://github.com/murillodejesus)** • *Learn by Practice!*
