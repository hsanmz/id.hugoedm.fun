import { GlobeIcon } from 'lucide-react';

export const PROJECTS = [
  {
    slug: 'webwatch',
    title: 'WebWatch',
    href: 'https://webwatch.hugoedm.fun/',
    dates: 'Aug 2026 - Present',
    active: true,
    openSource: true,
    description:
      'Self-hosted uptime monitor and error tracker built on Cloudflare Workers and D1. A separate cron worker probes each site on its own interval, records response times, and opens an incident after a configurable number of consecutive failures. A browser SDK posts frontend errors with stack traces to a Bearer-authenticated endpoint. Alerts, uptime history, and the login flow all run through Telegram, so the system stores no passwords.',
    technologies: [
      'TanStack Start',
      'React 19',
      'TypeScript',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Tailwind CSS v4',
      'Telegram Bot API',
    ],
    links: [
      {
        type: 'Website',
        href: 'https://webwatch.hugoedm.fun/',
        icon: <GlobeIcon className="size-3" />,
      },
    ],
    image: '',
    video: '',
  },

  {
    slug: 'ppdb-ptdarrahman',
    title: 'PPDB PTDARRAHMAN',
    href: 'https://ptd.arrahmanic.org',
    dates: 'Aug 2026 - Present',
    active: true,
    openSource: true,
    description:
      "Admissions platform and public site for Pesantren Tahfidz Qur'an dan Digital Ar-Rahman. A pnpm and Turborepo monorepo connects React 19 portals for applicants and staff, a Next.js 16 company profile and CMS, a FastAPI API on MySQL and Redis, and an independently built WhatsApp gateway. Applicants register, pay the form fee by Xendit QRIS, submit documents, take academic and psychology CBT exams, attend Tahfidz and joint family interviews, then review and sign a digital LoA. Staff manage scoring, selection, and applicant dossiers. Public receipt and LoA checks open from QR codes without login. Tuition payments after acceptance are handled outside the PPDB system.",
    technologies: [
      'React 19',
      'Vite 8',
      'Next.js 16',
      'FastAPI',
      'MySQL',
      'Redis',
      'BullMQ',
      'Xendit',
      'Docker',
      'Turborepo',
    ],
    links: [
      {
        type: 'Website',
        href: 'https://ptd.arrahmanic.org',
        icon: <GlobeIcon className="size-3" />,
      },
      {
        type: 'Applicant Portal',
        href: 'https://ppdbptd.arrahmanic.org',
        icon: <GlobeIcon className="size-3" />,
      },
      {
        type: 'Admin Panel',
        href: 'https://adminptd.arrahmanic.org',
        icon: <GlobeIcon className="size-3" />,
      },
    ],
    image: '',
    video: '',
  },

  {
    slug: 'payptd',
    title: 'PayPTD',
    href: 'https://payptd.hugoedmoundo.workers.dev/?landing=1',
    dates: '2026',
    active: true,
    openSource: true,
    description:
      "School finance and payment platform for Pesantren Tahfidz Qur'an dan Digital Ar-Rahman. TanStack Start runs on Cloudflare Workers with D1 in production and a local SQLite driver for development and offline tests. The ledger handles recurring SPP, event and other invoices, installments, voluntary infaq, manual transfers, cash, and Xendit checkout. Idempotent billing and guarded payment status changes prevent duplicate invoices and double settlement. Parents pay for linked students, while staff manage verification, expenses, archives, receipts, and financial reports. A Capacitor Android app uses the same backend.",
    technologies: [
      'TanStack Start',
      'React 19',
      'TypeScript',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Drizzle ORM',
      'Xendit',
      'Capacitor',
    ],
    links: [
      {
        type: 'Website',
        href: 'https://payptd.hugoedmoundo.workers.dev/?landing=1',
        icon: <GlobeIcon className="size-3" />,
      },
    ],
    image: '',
    video: '',
  },

  {
    slug: 'payroll-pt-psf',
    title: 'Payroll PT PSF',
    href: 'https://payroll-app-ptpsf.vercel.app/',
    dates: 'May 2026',
    active: true,
    openSource: false,
    description:
      "Payroll system for PT Pangestu Suryaning Famili. A Laravel 11 app keeps employee records and attendance in MySQL, then turns the month's attendance into salary runs. Staff manage employees, review attendance, and process monthly distributions from one admin panel. Tailwind CSS handles the interface.",
    technologies: ['Laravel 11', 'MySQL', 'Tailwind CSS'],
    links: [
      {
        type: 'Website',
        href: 'https://payroll-app-ptpsf.vercel.app/',
        icon: <GlobeIcon className="size-3" />,
      },
    ],
    image: '',
    video: '',
  },

  {
    slug: 'luminaprep',
    title: 'LuminaPrep',
    href: '',
    dates: '2026',
    active: true,
    openSource: true,
    description:
      'AI learning platform built as a monorepo. The React 19 frontend talks to a FastAPI backend through an Express BFF proxy. MySQL stores application data, Redis and Celery run background jobs, and ChromaDB handles vector storage. Langfuse records LLM traces and latency probes so the team can inspect AI features after deployment. Docker Compose starts the frontend, API, Celery worker, Redis, MySQL, and phpMyAdmin together.',
    technologies: [
      'React 19',
      'FastAPI',
      'MySQL',
      'Redis',
      'Celery',
      'ChromaDB',
      'Docker',
    ],
    links: [],
    image: '',
    video: '',
  },

  {
    slug: 'queue-flow',
    title: 'Queue Flow',
    href: 'https://queue-flow-rouge.vercel.app/',
    dates: 'Apr 2026',
    active: true,
    openSource: true,
    description:
      'Queue management app built with Vite, React, and Supabase. Supabase provides the database and API, so the frontend runs without a separate server. The app organizes queues by period.',
    technologies: ['Supabase', 'Vite + React'],
    links: [
      {
        type: 'Website',
        href: 'https://queue-flow-rouge.vercel.app/',
        icon: <GlobeIcon className="size-3" />,
      },
    ],
    image: '',
    video: '',
  },
];
