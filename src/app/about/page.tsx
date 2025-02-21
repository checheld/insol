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
            <b>InSol Group</b> was established in 2022.
            <br />
            However, our founder, also serving as a architect, brings over 10 years of experience in
            the IT industry, continuously enhancing his skills year after year.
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
          We serve as your bridge to excellence as a service provider. Handling all technical
          languages, approaches, and methodologies is our forte. We specialize in translating
          complex technical queries into clear and concise business language, engaging in
          discussions with you to understand your product goals, anticipated outcomes, and
          preferences.
        </p>
      </section>
      <NumbersPeople />
      <section className='about__advantages'>
        <div className='about__advantages__left'>
          <p>
            Our team stands out because we go beyond simply providing website development services.
            We immerse ourselves in your business, analyzing its strengths, unique differentiators
            from your competitors, and identify bottlenecks that may be holding you back from
            growth. We believe that technology is just a means to an end, where a deep understanding
            of business specifics guarantees success by 70 percent.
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
