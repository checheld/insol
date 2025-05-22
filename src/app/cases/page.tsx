import type { Metadata } from 'next'
import Image from 'next/image'
import CasesCarousel from '@/components/sections/cases'
import ContactUs from '@/components/sections/main/ContactUs'
import './styles.sass'
import './media.sass'

export const metadata: Metadata = {
  title: 'Experience in Web and Digital Development Showcased in Our Portfolio – [InSol Group]',
  description:
    'Explore our portfolio of developed websites and digital platforms for clients from the USA and Europe. We create effective business solutions, including corporate websites, e-commerce platforms, SaaS products, custom web applications, and more.',
  keywords: [
    'web development success stories',
    'business-driven software case studies',
    'real-world SaaS development projects',
    'fintech software transformation case study',
    'e-commerce software scaling solutions',
    'logistics automation success cases',
    'innovative booking platform development',
    'startup MVP case study',
    'AI-powered software development success',
    'custom ERP implementation case study',
    'high-load web application optimization',
    'cloud migration project example'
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

export default function CasesPage() {
  return (
    <main className='cases'>
      <section className='cases__top-banner'>
        <div className='cases__top-banner__main'>
          <div className='cases__top-banner__main__container'>
            <h1>
              explore
              <br />
              <span>our portfolio</span>
            </h1>
            <p>
              to see some of the web development projects we have successfully delivered for our
              satisfied clients.
            </p>
            <p>
              At <b>InSol Group</b> we specialize in crafting bespoke web solutions tailored to meet
              the unique needs of our clients. 
            </p>
          </div>
          <Image src='/images/cases-top.png' alt='team' width={570} height={300} />
        </div>
        <div className='cases__top-banner__text'>
          <div>
            <p>
              Whether you are looking to build a web solution, develop a custom web application, or
              enhance your online presence —
            </p>
            <hr />
          </div>
          <div className='cases__top-banner__text__right'>
            our expertise and commitment to excellence ensure that your project is in safe hands
          </div>
        </div>
      </section>
      <div className='cases__container'>
        <CasesCarousel />
        <ContactUs />
      </div>
    </main>
  )
}
