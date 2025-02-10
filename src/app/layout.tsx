import { Suspense } from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import '../styles/global.sass'
import '../styles/media.sass'

const karlaFont = localFont({
  src: '../common/fonts/karla.woff',
  variable: '--karla-font'
})
const fjallaFont = localFont({
  src: '../common/fonts/FjallaOne-Regular.woff',
  variable: '--fjalla-font'
})

export const metadata: Metadata = {
  title: 'Insol Group',
  description: 'Insol Group'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`App ${karlaFont.variable} ${fjallaFont.variable}`}>
        <Header />
        <Suspense>{children}</Suspense>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
