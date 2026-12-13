<details>
<summary>🇧🇷 <strong>Ler este Case Study em Português (PT-BR)</strong> — clique para expandir</summary>

<br />

## 💚 MyPocket `v2.0.0` — Smart Finance PWA (Case Study & Arquitetura)

Este repositório é o **showcase público de arquitetura, segurança e produto** do **MyPocket (`v2.0.0`)** — um aplicativo pessoal **Offline-First e Mobile-First (PWA)** de controle financeiro inteligente construído em **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), Gemini API, WebAuthn e Google Apps Script**.

🌐 **Página Interativa do Showcase (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/

> 🔒 **Por que este repositório não contém o código-fonte completo?**  
> O MyPocket é um produto pessoal em uso real e evolução contínua; o código de produção permanece privado. Este showcase documenta a arquitetura, decisões de engenharia, políticas de segurança (RLS + criptografia), galeria real de telas e o fluxo de integração da **Gemini API**.

### O que há de mais recente na `v2.0.0`
- **🔔 Alertas Inteligentes:** avisos discretos de contas atrasadas/vencendo em 3 dias, fechamento/vencimento de cartões e tetos de categoria ≥ 80%.
- **🧠 Fechamento Mensal com IA:** comparativo automático do que mais subiu e baixou vs. mês anterior, projeção do próximo mês (parcelas + fixas) e diagnóstico personalizado via Gemini API.
- **🔍 Busca Global Multi-Meses:** pesquisa instantânea em todo o histórico com filtros avançados e totais acumulados.
- **📸 Câmera Leve Eco-RAM & Web Share Target:** câmera integrada no PWA (elimina falta de memória no Android) + compartilhamento direto de prints de Pix, PDFs e CSV pelo menu Compartilhar do celular.
- **📶 Modo Offline Completo:** Service Worker + cofre persistente no IndexedDB + fila FIFO de sincronização automática ao reconectar.
- **🧬 Biometria WebAuthn, PIN PBKDF2 & Backup AES-256-GCM:** desbloqueio por Digital/Face ID + PIN criptografado (120 mil iterações), botão **Pagar Fatura** em 1 clique e backups completos criptografados.
- **🛡️ Blindagem de Segurança E/S:** CSP restritiva, Rate Limiting em todas as APIs, JWT + trava de proprietário, webhook SHA-256 `timingSafeEqual`, proteção anti-CSV Formula Injection e 10 tabelas com **Row Level Security (RLS)**.

---

</details>

# 💚 MyPocket `v2.0.0` — Smart Finance PWA (Architecture & Case Study)

![Version](https://img.shields.io/badge/version-v2.0.0-00f59b?style=for-the-badge&labelColor=0b1322)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini-Multimodal%20API-4285F4?style=for-the-badge&logo=google)
![Offline PWA](https://img.shields.io/badge/PWA-Offline--First-065f46?style=for-the-badge)

Public product & engineering showcase for **MyPocket (`v2.0.0`)** — an **Offline-First, mobile-first Progressive Web App (PWA)** for smart financial management built with **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), IndexedDB, WebAuthn, Google Gemini API, and Google Apps Script**.

🌐 **Interactive Showcase & Screenshot Gallery (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/  
🧪 **Live Companion Demo (Open-Source Gemini Extraction Workbench):** https://github.com/murillodejesus/gemini-structured-extractor

> 🔒 **Repository Note:** MyPocket is an active personal product in continuous evolution (`v1.0` → `v2.0.0`), so its production source code remains private. This showcase documents its system architecture, security engineering, real demo screenshots, and AI integration patterns.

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

## ✨ Highlights (`v1.9` & `v2.0.0`)

- **🔔 Smart Alerts Bar:** Actionable alerts on Home for overdue/upcoming bills (≤ 3 days), credit card closing/due dates, and category caps ≥ 80%.
- **🧠 AI Monthly Closing & Next-Month Forecast:** Executive monthly breakdown (top risers & drops vs. prior month, fixed + installments projection, and Gemini AI insights with offline fallback).
- **🔍 Global Multi-Month Search:** Accent-insensitive search across the entire transaction history with period, category, and person filters plus live accumulated totals.
- **📸 Eco-RAM In-App Camera & Android Web Share Target:** Lightweight `getUserMedia` camera (`1280×960` → ~150 KB via `createImageBitmap`) prevents Android OOM crashes, plus native Share Sheet ingestion for Pix screenshots, receipts, PDFs, `.OFX` and `.CSV`.
- **📶 Offline-First PWA + IndexedDB Sync Queue:** Service Worker shell caching + Persistent IndexedDB vault + FIFO sync queue let you open the app and log/edit expenses with zero signal — auto-syncing once back online.
- **🧬 WebAuthn Biometrics, PBKDF2 PIN & AES-256-GCM Backups:** Native Fingerprint/Face ID + PBKDF2-HMAC-SHA256 PIN lock (120k iterations), 1-tap **Pay Card Statement**, and SHA-256 / AES-256-GCM encrypted full backups.

---

## 🏗️ System Architecture (`v2.0.0`)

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
        PG["PostgreSQL + Row Level Security (10 Tables)"]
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
| **Deployment** | `Vercel` · `GitHub Actions` · `GitHub Pages` |

---

Built by **[Murillo de Jesus](https://github.com/murillodejesus)** • *Learn by Practice!*
