import Image from 'next/image'
import NumbersPeople from '@/components/sections/about/NumbersPeople'
import ContactUs from '@/components/sections/main/ContactUs'
import Values from '@/components/sections/about/Values'
import './styles.sass'
import '../styles/styles.sass'
import './media.sass'

export default function About() {
  return (
    <main className='about'>
      <div className='about__info'>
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
      </div>
      <div className='about__cto'>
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
      </div>
      <NumbersPeople />
      <div className='about__advantages'>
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
              <li>
                We streamline processes to enable you to focus on business growth rather than manual
                tasks.
              </li>
              <li>
                We are able to develop an application for testing hypotheses within a minimal budget
                and in a short timeframe.
              </li>
              <li>
                By utilizing our specialist team, we minimize the costs associated with recruiting
                employees for your team, with the risks being shouldered by us.
              </li>
              <li>
                We tailor our search for a specialist to align with your unique requirements (based
                on agreement).
              </li>
              <li>
                By entrusting us with product development, you can dedicate more time to your core
                business. We handle tasks such as selecting technologies, outlining requirements,
                and developing architecture.
              </li>
            </ul>
            <p>
              Ultimately, our team assumes full responsibility for the project, ensuring a specific
              and satisfactory outcome for the customer.
            </p>
          </div>
        </div>
      </div>
      <Values />
      <div className='main__container'>
        <div className='about__awards'>
          <div className='about__awards__text'>
            <h2>Awards</h2>
            <p>
              Our awards are a testament to our commitment to quality, innovation, and
              professionalism. We are delighted to share with you our achievements and successful
              projects that have earned recognition from experts and clientsG
            </p>
          </div>
          <div className='about__awards__icons'>
            <div>
              <Image src='/images/award-1.png' alt='team' width={99} height={99} />
            </div>
            <div>
              <Image src='/images/award-2.png' alt='team' width={126} height={99} />
            </div>
            <div>
              <Image src='/images/award-3.png' alt='team' width={136} height={114} />
            </div>
            <div>
              <Image src='/images/award-4.png' alt='team' width={89} height={98} />
            </div>
            <div>
              <Image src='/images/award-5.png' alt='team' width={107} height={117} />
            </div>
            <div>
              <Image src='/images/award-2.png' alt='team' width={99} height={99} />
            </div>
          </div>
        </div>
        <ContactUs />
        <div className='main__container__image' />
      </div>
    </main>
  )
}
