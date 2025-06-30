import { Suspense } from 'react'
import localFont from 'next/font/local'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import CookiesModal from '@/components/CookiesModal'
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

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <head>
        <link rel='icon' href='%PUBLIC_URL%/images/favicon_black.svg' sizes='32x32' />
        <link rel='apple-touch-icon' href='%PUBLIC_URL%/images/favicon_black.svg' />
      </head>
      <body className={`App ${karlaFont.variable} ${fjallaFont.variable}`}>
        <Header />
        <Suspense>{children}</Suspense>
        <Footer />
        <ScrollToTop />
        <CookiesModal />
      </body>
    </html>
  )
}
