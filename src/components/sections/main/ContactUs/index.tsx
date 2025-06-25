'use client'

import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import './styles.sass'
import './media.sass'

export const metadata: Metadata = {
  title: 'Contact Us – [InSol Group]',
  description:
    'Get in touch for a consultation on your product development and receive a comprehensive business audit before initiating your project.',
  metadataBase: new URL('https://insolgroup.dev/#contact-us'),
  keywords: [
    'IT project consultation',
    'business audit services',
    'custom web application inquiry',
    'software development contact',
    'e-commerce platform consultation',
    'tourism and hospitality IT solutions contact',
    'healthcare application development inquiry',
    'education technology development contact',
    'logistics and transport software consultation',
    'manufacturing industry IT solutions inquiry',
    'startup IT development contact',
    'booking system development consultation'
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

const ContactUsForm = dynamic(() => import('./Form'), { ssr: false })

export default function ContactUs() {
  return (
    <section className='contactUs' id='contact-us'>
      <div className='contactUs__wrapper'>
        <h2>Contact Us</h2>
        <ContactUsForm />
      </div>
    </section>
  )
}
