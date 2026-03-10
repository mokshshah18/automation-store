# Automation Store - SaaS Landing Page

A modern, high-converting B2B SaaS landing page for selling enterprise automation workflows including LinkedIn outreach, email campaigns, lead generation, and customer data integration.

## Features

✨ **Modern Landing Page**
- Professional design with fancy gradient backgrounds
- Times New Roman serif font for sophisticated branding
- Responsive mobile-first design
- Smooth animations and transitions

📧 **Email Capture**
- Integrated Supabase backend for email collection
- Real-time form validation and feedback
- Email storage with timestamps

🚀 **Ready for Production**
- Built with Next.js 14 (App Router)
- Optimized for Vercel deployment
- TypeScript support
- Tailwind CSS for styling

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **Font**: Times New Roman

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Supabase account (free tier available)

### Installation

1. **Clone and install dependencies**
```bash
npm install
```

2. **Set up Supabase**
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Create a table named `subscribers` with columns:
     - `id` (UUID, primary key)
     - `email` (text, unique)
     - `automation_interest` (text, optional)
     - `created_at` (timestamptz)
   - Get your Supabase URL and Anon Key from Project Settings

3. **Configure environment variables**
```bash
cp .env.example .env.local
```

Then edit `.env.local` with your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. **Enable RLS on subscribers table**
   - In Supabase, go to Authentication > Policies
   - Create an INSERT policy to allow public email submissions
   - Example policy: `(true)` with role `anon`

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. **Push to Git**
```bash
git push -u origin claude/saas-landing-page-c1x9Q
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Add environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
   - Deploy

## Project Structure

```
automation-store/
├── app/
│   ├── api/
│   │   └── subscribe/
│   │       └── route.ts          # Email subscription API
│   ├── components/
│   │   ├── Header.tsx            # Navigation header
│   │   ├── Hero.tsx              # Hero section with email form
│   │   ├── Features.tsx          # Automation showcase
│   │   └── CTA.tsx               # Call-to-action & footer
│   ├── lib/
│   │   └── supabase.ts           # Supabase client
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

## Customization

### Change Automation Types
Edit the `automations` array in `app/components/Features.tsx` to showcase your specific automation solutions.

### Update Branding
- Logo: Edit the "AS" text in `Header.tsx`
- Colors: Modify gradient colors in components (from-blue-600, to-purple-600, etc.)
- Font: Change in `tailwind.config.ts` (currently Times New Roman)

### Modify Copy
Update text in Hero, Features, and CTA components to match your messaging and value proposition.

## Email Form Features

✅ Real-time validation
✅ Success/error feedback
✅ Async form submission
✅ Prevents duplicate submissions
✅ Stores automation interest preferences

## Security

- Public RLS policy only allows INSERT (no SELECT/UPDATE/DELETE)
- Email validation on frontend and backend
- CORS protection via Next.js API routes
- No sensitive data exposed in client-side code

## Next Steps

1. Customize automation descriptions and benefits
2. Add your company branding and logo
3. Update footer links (About, Blog, Contact pages)
4. Set up email notification workflow in Supabase
5. Add analytics (Google Analytics, Mixpanel, etc.)
6. Create thank-you page after email submission

## Support

For questions or issues, check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
