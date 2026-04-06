import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Noto_Nastaliq_Urdu } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppOrderButton } from '@/components/product/WhatsAppOrderButton'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const notoNastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-noto-nastaliq',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Waseem Collection | Wholesale Unstitched Fabric | Millat Road Faisalabad',
  description: 'Shop Men & Women unstitched fabric at wholesale rates. Reseller discounts available. Nationwide delivery. Near Haqbaho Chowk, Millat Road, Faisalabad. WhatsApp: +92 3115 75 53 32',
  keywords: 'wholesale unstitched fabric faisalabad, reseller clothing pakistan, lawn fabric wholesale, khaddar wholesale faisalabad',
  openGraph: {
    title: 'Waseem Collection | Wholesale Unstitched Fabric | Millat Road Faisalabad',
    description: 'Shop Men & Women unstitched fabric at wholesale rates.',
    url: 'https://waseemcollection.com',
    siteName: 'Waseem Collection',
    locale: 'en_PK',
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
      <body className={`${cormorant.variable} ${dmSans.variable} ${notoNastaliq.variable} font-body bg-brand-cream text-brand-dark min-h-screen flex flex-col`}>
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX', { page_path: window.location.pathname });
            `,
          }}
        /> */}
        
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppOrderButton isFloating={true} />
      </body>
    </html>
  )
}
