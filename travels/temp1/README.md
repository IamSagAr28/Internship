# World Nest Holidays - Tour & Travel Website

A professional tour and travel website built with Next.js and Tailwind CSS.

## Features

- **Home Page**: Hero slider, popular packages, testimonials.
- **Tour Packages**: Categorized by Domestic, International, etc.
- **Booking System**: Easy inquiry form.
- **Gallery**: Photo gallery of tours.
- **Contact**: Office details and contact form.
- **WhatsApp Integration**: Direct chat support.
- **Responsive Design**: Mobile-friendly interface.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app`: Page routes
- `src/components`: Reusable UI components (Navbar, Footer, PackageCard, etc.)
- `public`: Static assets

## Customization

- To update contact details, edit `src/components/Footer.tsx` and `src/app/contact/page.tsx`.
- To add/remove packages, edit `src/app/packages/page.tsx` or fetch from an API.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
