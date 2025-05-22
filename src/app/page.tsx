import type { Metadata } from 'next'
import ContactUs from '@/components/sections/main/ContactUs'
import Feedback from '@/components/sections/main/Feedback'
import Introducing from '@/components/sections/main/Introducing'
import TalkNumbers from '@/components/sections/main/Numbers'
import Services from '@/components/sections/main/Services'
import Skills from '@/components/sections/main/Skills'
import './styles/styles.sass'
import './styles/media.sass'

export const metadata: Metadata = {
  title: 'Custom Web and Application Development Services – [InSol Group]',
  description:
    'Delivering tailored web solutions to meet your business needs. Expertise in custom application development for enhanced performance.',
  keywords: [
    'custom web application development',
    'CTO as a service for startups',
    'business-oriented software development',
    'full-cycle web development company',
    'scalable web platforms for enterprises',
    'outsourcing web development team',
    'innovative IT solutions provider',
    'dedicated developers for startups',
    'software architecture and consulting',
    'AI-driven software development',
    'custom software development company USA',
    'enterprise IT solutions provider Europe',
    'SaaS development company Asia',
    'Armenian web development firm',
    'CTO outsourcing for SaaS startups',
    'web app development for small business',
    'B2B software development solutions',
    'custom CRM development for enterprises',
    'rapid MVP launch services'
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

export default function HomePage() {
  return (
    <main className='main'>
      <Introducing />
      <Services />
      <Skills />
      <TalkNumbers />
      <div className='main__container'>
        <Feedback />
        <ContactUs />
        <div className='main__container__image' />
      </div>
    </main>
  )
}
