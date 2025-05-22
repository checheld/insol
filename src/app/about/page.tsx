import type { Metadata } from 'next'
import Image from 'next/image'
import NumbersPeople from '@/components/sections/about/NumbersPeople'
import ContactUs from '@/components/sections/main/ContactUs'
import Values from '@/components/sections/about/Values'
import data from '@/common/data'
import './styles.sass'
import '../styles/styles.sass'
import './media.sass'

export const metadata: Metadata = {
  title: 'Your Partner in IT Innovation: Acting as Your Product CTO – [InSol Group]',
  description: `We serve as your product's CTO, delivering custom web and application development to enhance your business productivity in line with the latest IT trends.`,
  keywords: [
    'custom web development',
    'bespoke application development',
    'IT consulting services',
    'acting CTO services',
    'technology leadership for businesses',
    'productivity enhancement through IT',
    'business process optimization',
    'digital transformation consulting',
    'strategic IT partnership',
    'innovative IT solutions',
    'custom software solutions',
    'IT strategy development',
    'technology trend integration',
    'business productivity improvement',
    'tailored IT services',
    'enterprise application development',
    'IT project management',
    'custom IT infrastructure',
    'business-focused IT solutions',
    'IT-driven business growth',
    'technology advisory services',
    'IT leadership consulting',
    'custom digital solutions',
    'business efficiency through technology',
    'IT innovation for businesses',
    'client-centric IT development',
    'technology solutions for business productivity',
    'custom IT consulting',
    'IT partnership for business success',
    'technology-driven business solutions',
    'was kostet eine webseite in deutschland?',
    'wie finde ich eine gute webagentur?',
    'welche plattform für online-shop ist die beste?',
    'wie lange dauert webentwicklung?',
    'wie verbessert man seo einer webseite?'
  ]
}

export default function AboutPage() {
  return (
    <main className='about'>
      <section className='about__info'>
        <div className='about__info__text'>
          <h1>About</h1>
          <h1 className='about__info__text__name'>InSol Group</h1>
          <hr />
          <p>
            Founded in 2022,&nbsp;
            <b>InSol Group</b> is backed by over a decade of experience in the IT industry, thanks
            to our founder, who also serves as our lead architect. Continuously refining our
            expertise, we ensure that our solutions are innovative, reliable, and tailored to your
            business needs.
          </p>
        </div>
        <Image src='/images/team-1.png' alt='team' width={570} height={370} />
      </section>
      <section className='about__cto'>
        <div className='about__cto__title'>
          We become a CTO
          <br /> of your product
        </div>
        <p>
          We are your bridge to excellence, transforming complex technical challenges into clear
          business solutions. Our strength lies in mastering all technical languages, methodologies,
          and approaches. We engage in meaningful conversations to fully understand your product
          goals, expected outcomes, and unique preferences, ensuring that our solutions are tailored
          to your vision.
        </p>
      </section>
      <NumbersPeople />
      <section className='about__advantages'>
        <div className='about__advantages__left'>
          <p>
            At InSol Group, we do more than just develop websites—we become an extension of your
            team. We dive deep into your business, analyzing its strengths, unique market
            differentiators, and pinpointing bottlenecks that may hinder growth. Our philosophy is
            simple: technology is merely a tool, while a thorough understanding of your business is
            the key to achieving 70% of your success.
          </p>
          <Image src='/images/advantages-1.png' alt='team' width={470} height={516} />
        </div>
        <div className='about__advantages__right'>
          <Image src='/images/advantages-2.png' alt='team' width={670} height={306} />
          <div className='about__advantages__right__text'>
            <h3>Advantages of working with us:</h3>
            <ul>
              {data.advantages.map((el, i) => (
                <li key={i}>{el}</li>
              ))}
            </ul>
            <p>
              Ultimately, our team assumes full responsibility for the project, ensuring a specific
              and satisfactory outcome for the customer.
            </p>
          </div>
        </div>
      </section>
      <Values />
      <div className='main__container'>
        <section className='about__awards'>
          <div className='about__awards__text'>
            <h2>Awards</h2>
            <p>
              Our awards are a testament to our commitment to quality, innovation, and
              professionalism. We are delighted to share with you our achievements and successful
              projects that have earned recognition from experts and clientsG
            </p>
          </div>
          <div className='about__awards__icons'>
            {data.awards.map((el, i) => (
              <div key={i}>
                <Image src={el.path} alt='team' width={el.width} height={el.height} />
              </div>
            ))}
          </div>
        </section>
        <ContactUs />
        <div className='main__container__image' />
      </div>
    </main>
  )
}
