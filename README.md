<details>
<summary>🇧🇷 <strong>Ler este Case Study em Português (PT-BR)</strong> — clique para expandir</summary>

<br />

## 💚 MyPocket — Smart Finance PWA (Case Study & Arquitetura)

Este repositório é o **showcase público de arquitetura e produto** do **MyPocket (v1.8+)** — um aplicativo pessoal **mobile-first (PWA)** de gestão financeira inteligente construído com código autoral em **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), Gemini API e Google Apps Script**.

🌐 **Página Interativa do Showcase (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/

> 🔒 **Por que este repositório não contém o código-fonte completo?**  
> O MyPocket é um produto pessoal em uso real e evolução contínua; o código de produção permanece privado. Este showcase documenta a arquitetura, decisões de engenharia, políticas de segurança (RLS) e o fluxo de integração da **Gemini API**.

### O que o MyPocket resolve
- **Leitura automática via Gemini API (extração estruturada):** notas fiscais, áudios, arquivos **OFX** e **CSV** convertidos em lançamentos normalizados com schema JSON validado.
- **Automação 24h no Google Drive:** rotinas em **Google Apps Script** monitoram novos arquivos e alimentam o fluxo automaticamente.
- **Controle completo de cartões e terceiros:** faturas, parcelamentos, divisão de gastos e saldos compartilhados.
- **Segurança no nível do banco:** autenticação via Supabase Auth + **Row Level Security (RLS)** garantindo isolamento por usuário diretamente no PostgreSQL.
- **Sobre o uso de IA:** a IA entra exclusivamente via **integração de APIs dentro do aplicativo** (extração estruturada e assistente financeiro conectado aos dados), não para gerar código.

---

</details>

# 💚 MyPocket — Smart Finance PWA (Architecture & Case Study)

Public product & engineering showcase for **MyPocket (v1.8+)** — a personal, handcrafted **mobile-first Progressive Web App (PWA)** for smart financial management built with **Next.js 15, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), Google Gemini API, and Google Apps Script**.

🌐 **Interactive Showcase (GitHub Pages):** https://murillodejesus.github.io/mypocket-showcase/  
🧪 **Live Companion Demo (Open-Source Gemini Extraction Workbench):** https://github.com/murillodejesus/gemini-structured-extractor

> 🔒 **Repository Note:** MyPocket is an active personal product in continuous evolution, so its production source code remains private. This public showcase documents its system architecture, security model, and AI API integration patterns without exposing private credentials or proprietary business code.

---

## 🎯 Problem & Product Vision

Tracking personal finances breaks down when every purchase requires tedious manual typing across receipts, voice reminders, bank exports (OFX/CSV), and shared credit card bills.

**MyPocket** eliminates manual data entry while keeping full control and security:
- **Multimodal Ingestion via Gemini API:** Converts receipts, voice notes, OFX statements, and CSV exports into strictly structured, categorized financial transactions.
- **24/7 Google Drive Automation:** Google Apps Script monitors designated Drive folders and triggers ingestion automatically.
- **Credit Cards, Splits & Third-Party Balances:** Tracks billing cycles, installments, shared expenses, and amounts owed by/to other people.
- **Mobile-First Dark Neon PWA:** Installable on Android/iOS home screens with fast navigation built for daily use.

> **About AI usage:** MyPocket uses AI strictly via **API integrations inside the product** (Gemini API structured data extraction & in-app financial assistant) — the application itself is handcrafted TypeScript/Next.js engineering, not AI-generated code.

---

## 🏗️ System Architecture

```mermaid
flowchart TB
    User["Mobile / Desktop User<br/>(Installable PWA — Next.js 15 + TypeScript)"]

    subgraph Ingestion["Multimodal & Automated Ingestion"]
        Manual["Manual Entry / Receipt Photo / Voice Note"]
        BankFiles["OFX & CSV Bank Exports"]
        DriveWatch["Google Apps Script<br/>(24/7 Google Drive Watcher)"]
    end

    subgraph AI["AI API Integration Layer"]
        Gemini["Google Gemini API<br/>(Structured JSON Schema Extraction)"]
        Validator["TypeScript Schema Validation<br/>& Normalization"]
    end

    subgraph Backend["Data & Security Layer (Supabase)"]
        Auth["Supabase Auth (JWT)"]
        PG["PostgreSQL + Row Level Security (RLS)"]
    end

    User --> Manual
    User --> BankFiles
    DriveWatch --> Gemini
    Manual --> Gemini
    BankFiles --> Validator
    Gemini --> Validator
    Validator --> Auth
    Auth --> PG
    PG --> User
```

---

## 🔐 Key Engineering Decisions

### 1. Database-Level Isolation with Supabase Row Level Security (RLS)
Every financial table (`transactions`, `cards`, `installments`, `third_party_balances`) enforces strict PostgreSQL RLS policies so authorization is guaranteed at the database engine level, not only in frontend or API routes:

```sql
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only access their own transactions"
  ON transactions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

### 2. Deterministic Structured Extraction via Gemini API
Instead of parsing fragile free-form text from LLM responses, MyPocket integrates the Gemini API with structured JSON schemas and validates every payload in TypeScript before persisting to PostgreSQL:
- Normalizes Brazilian currency formatting (`R$ 79,90` → `79.90`) and ISO dates (`YYYY-MM-DD`).
- Maps merchant names to user-defined categories and credit cards.
- Supports receipts, short voice memos, and bank statement files seamlessly.

### 3. Zero-Friction 24/7 Google Drive Pipeline
Google Apps Script watches an inbox folder in Google Drive on a schedule, picks up newly uploaded receipts or OFX/CSV files, triggers structured processing, and archives processed files automatically.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & UI** | `Next.js 15` · `React` · `TypeScript` · `Tailwind CSS` · `PWA` |
| **Backend & Database** | `PostgreSQL` · `Supabase Auth` · `Row Level Security (RLS)` |
| **AI APIs & Automation** | `Gemini API (Structured Output)` · `Google Apps Script` · `OFX / CSV Parsers` |
| **Deployment** | `Vercel` · `GitHub` |

---

## 📸 Screenshots & Media

To display real screenshots of MyPocket right here, add your images to the `screenshots/` directory:
- `screenshots/dashboard.png` — Main dark-neon mobile overview
- `screenshots/ai-ingestion.png` — Gemini API receipt & audio structured extraction flow
- `screenshots/cards-and-splits.png` — Credit card billing cycle & expense splitting view

*(In the meantime, explore the interactive dark-neon product preview on the [live GitHub Pages showcase](https://murillodejesus.github.io/mypocket-showcase/).)*

---

Built by **[Murillo de Jesus](https://github.com/murillodejesus)** • *Learn by Practice!*
