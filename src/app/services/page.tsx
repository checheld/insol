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
    'affordable website for small businesses USA',
    'API integration web development USA',
    'multilingual website development services',
    'eCommerce platform with ERP integration',
    'progressive web app development USA',
    'cloud-based platform development services',
    'custom eCommerce solutions for small businesses',
    'mobile-friendly online store design',
    'eCommerce platform optimization for SEO',
    'custom website development for startups',
    'best website development trends 2025',
    'create a modern website for my business',
    'project audit services',
    'technical specification development',
    'short-term development projects',
    'long-term development partnerships',
    'technology consulting services',
    'IT architecture planning',
    'frontend development services',
    'backend development services',
    'API integration solutions',
    'custom software development',
    'e-commerce web development',
    'tourism and hospitality web solutions',
    'healthcare application development',
    'education platform development',
    'logistics and transport software',
    'manufacturing industry IT solutions',
    'startup IT development',
    'booking platform development',
    'custom CRM development',
    'ERP system development',
    'responsive web design',
    'mobile application development',
    'cloud-based application development',
    'SaaS application development',
    'enterprise application integration',
    'UI/UX design services',
    'web portal development',
    'content management system development',
    'digital transformation consulting',
    'IT project management services',
    'webseite erstellen für kleine unternehmen',
    'moderne webseitenentwicklung trends 2025',
    'individuelle webseite programmieren lassen',
    'günstige webentwicklung deutschland',
    'plattform entwickeln lassen',
    'b2b plattform erstellen deutschland',
    'online shop plattform programmieren',
    'app und webplattform entwicklung',
    'plattformentwicklung kosten berechnen',
    'webdesign für restaurants deutschland',
    'webseitenentwicklung für immobilien',
    'online-shop für fashion-marken erstellen',
    'webplattform für bildungsprojekte',
    'individuelle lösungen für startups',
    'api-integration webentwicklung deutschland',
    'mehrsprachige webseiten erstellen',
    'ecommerce plattform mit erp-integration',
    'progressive web apps entwicklung deutschland',
    'cloud-basierte plattformentwicklung europa'
  ]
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
