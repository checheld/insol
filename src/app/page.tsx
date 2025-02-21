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
    'bespoke web development services',
    'affordable website design',
    'e-commerce platform development',
    'tailoredapplication development',
    'bespoke software solutions',
    'enterprise app applications',
    'SaaS application development',
    'single-page application development',
    'custom CRM development',
    'API integration services',
    'portal development',
    'UX/UI design services',
    'full-stack development',
    'front-end development services',
    'back-end development services',
    'custom database development',
    'cloud application development',
    'custom ERP solutions',
    'application maintenance',
    'secure application development',
    'custom e-commerce solutions',
    'B2B portal development',
    'B2B bespoke development',
    'custom dashboard development',
    'custom reporting solutions',
    'webentwicklung dienstleistungen',
    'webseiten erstellen lassen',
    'bespoke web development germany/austria/switzerland',
    'responsive website development germany',
    'development for startups europe',
    'custom IT solutions for startups',
    'web development services USA',
    'hire outsiurce developers in the USA',
    'professional outstaff development company',
    'outsource development services New York',
    'Outsource and outstaff developers in Los Angeles',
    'top web development companies in Texas'
  ]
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
