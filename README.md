# SocialSync AI

Automated Instagram post-scheduling web application built to take content planning from draft to scheduled publish with minimal manual work.

<!-- Repoya arayüzden 1 adet ekran görüntüsü (ör. docs/screenshot.png) ekleyip aşağıdaki satırı aç -->
<!-- ![SocialSync AI Dashboard](./docs/screenshot.png) -->

## What It Does
- **Automated Scheduling:** Organizes and queues Instagram posts from a single web dashboard instead of managing drafts manually.
- **Content Workflow:** Streamlines captioning, media organization, and publishing timelines for consistent posting.
- **Modular Monorepo Architecture:** Keeps the web application and reusable UI components cleanly separated inside a Turborepo workspace.

## Tech Stack
- **Monorepo & Build:** Turborepo
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Shared Packages:** `@repo/ui` (shared React components), `@repo/typescript-config`, `@repo/eslint-config`
<!-- Projenin package.json'ında kullandığın veritabanı, auth ve AI/Instagram API kütüphanelerini tek satır olarak buraya ekle -->

## Key Technical Decisions
- **Why Turborepo + TypeScript?** Instead of keeping everything in one messy folder, I structured the app as a typed monorepo so UI components (`@repo/ui`) and configs stay reusable as new modules (like analytics or multi-platform connectors) are added.
- **Why Next.js?** Keeps frontend UI and backend API routes under one roof, making it much faster to ship and iterate on scheduling workflows without managing two separate deployments from day one.

## Project Structure
- `apps/web` — Main SocialSync AI Next.js web application
- `packages/ui` — Shared UI component library
- `packages/eslint-config` & `packages/typescript-config` — Shared linting and TS configs

## Running Locally

```bash
# Install dependencies
npm install

# Start the development server
npx turbo dev --filter=web
