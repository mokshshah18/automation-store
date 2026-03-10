import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Automation Store - Enterprise Workflow Solutions',
  description: 'Ready-made automation workflows for LinkedIn outreach, email campaigns, lead generation, and customer data integration. Deploy in minutes.',
  keywords: 'automation, workflow, API integration, lead generation, email automation',
  openGraph: {
    title: 'Automation Store - Enterprise Workflow Solutions',
    description: 'Ready-made automation workflows for LinkedIn outreach, email campaigns, lead generation, and customer data integration.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-serif">
        {children}
      </body>
    </html>
  )
}
