import type { Metadata } from 'next'
import localFont from "next/font/local"
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import '../styles/global.sass'

const karlaFont = localFont({
  src: '../common/fonts/karla.woff',
  variable: '--karla-font',
  weight: '100 900',
})
const fjallaFont = localFont({
  src: '../common/fonts/FjallaOne-Regular.woff',
  variable: '--fjalla-font',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: 'Insol Group',
  description: 'Insol Group',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`App ${karlaFont.variable} ${fjallaFont.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
