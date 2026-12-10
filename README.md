# Sky Tech Ltd — Official Website

Official website of **Sky Tech Ltd**, a technology company in Bangladesh providing:

- Custom web development
- Web application & software development
- E-commerce solutions
- Business software (ERP / POS)
- IT support & maintenance
- Hosting, domain & cloud setup

Built with Next.js and Tailwind CSS.

## Updating Company Information

All company information shown on the site (name, description, email, phone,
address, working hours and social links) is managed centrally in:

```
src/config/site.ts
```

Edit that single file to update the phone number, email, address or social
media URLs — the header, footer and contact section update automatically.
Leave a social URL empty (`""`) to hide that icon.

> Note: The contact form currently has no backend/email integration. Messages
> are not delivered yet — connect the form in `src/components/Contact/index.tsx`
> to an email service or API route to receive enquiries.

## Getting Started

Install dependencies and run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
pnpm build
pnpm start
```

## Pages

- `/` — Home (hero, services, about, contact)
- `/about` — About Sky Tech Ltd
- `/contact` — Contact page with enquiry form
- `/signin` — Sign in page (direct URL only, no header button)
- `/signup` — Sign up page (direct URL only, no header button)
- `/error` — 404 page

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
