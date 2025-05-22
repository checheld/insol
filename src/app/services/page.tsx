import type { Metadata } from 'next'
import Goals from '@/components/sections/services/Goals'
import HowWork from '@/components/sections/services/HowWork'
import Services from '@/components/sections/main/Services'
import ContactUs from '@/components/sections/main/ContactUs'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export const metadata: Metadata = {
  title: 'Comprehensive IT Services for Custom Web and Application Development – [InSol Group]',
  description:
    'Offering a wide range of IT services including project audit, technical specifications, short-term and long-term development, technology consulting, architecture planning, frontend and backend development, and API integration. Specialized solutions for industries such as software, e-commerce, tourism and hospitality, healthcare, education, logistics and transport, manufacturing, startups, and booking platforms.',
  keywords: [
    'in-depth IT project audit',
    'business process automation services',
    'detailed technical documentation for web projects',
    'short-term software development solutions',
    'scalable long-term software projects',
    'end-to-end SaaS platform development',
    'fintech web development services',
    'custom logistics software solutions',
    'AI-powered business automation',
    'full-stack product development',
    'software security audit for web applications',
    'cost-effective software prototyping',
    'dedicated UI/UX design team for SaaS',
    'marketplace platform development',
    'no-code/low-code development consulting'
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

export default function ServicesPage() {
  return (
    <main className='service'>
      <section className='service__top-banner'>
        <div className='service__top-banner__title'>
          <h1>
            Innovating <br />
            your web journey,
            <br />
            <span>one click at a time</span>
          </h1>
          <Icons.ServicesArrow />
        </div>
      </section>
      <Goals />
      <Services />
      <section className='service__industries'>
        <div className='service__industries__wrapper'>
          <h2>Industries</h2>
          <div>
            {data.Industries.map((industry, index) => (
              <div className='service__industries__element' key={index}>
                <h4>{industry.name}</h4>
                <p>{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='service__technologies'>
        <div className='service__technologies__wrapper'>
          <h2>The Main Technologies We Work With:</h2>
          <div className='service__technologies__list'>
            {data.fullTechnologies.map((el, i) => (
              <div className='service__technologies__item' key={i}>
                {el.icon}
                <div>{el.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className='service__container'>
        <HowWork />
        <ContactUs />
      </div>
    </main>
  )
}
