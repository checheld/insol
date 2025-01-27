import Goals from '@/components/sections/services/Goals'
import HowWork from '@/components/sections/services/HowWork'
import Services from '@/components/sections/main/Services'
import ContactUs from '@/components/sections/main/ContactUs'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
// import './media.sass'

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
          <div className='service__industries__list'>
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
