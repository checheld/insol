import Link from 'next/link'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function Skills() {
  return (
    <section className='skills'>
      <div className='skills__list'>
        <div className='skills__list__wrapper'>
          <h2>customer needs we solve</h2>
          <div className='skills__list__container'>
            {data.skills.map((el, i) => (
              <div className={`skills__list__skill ${el.identifier}`} key={i}>
                <div>{el.title}</div>
                <p>{el.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='skills__technologies'>
        <div className='skills__technologies__description'>
          <h2>we use latest technologies</h2>
          <p>
            With our innovative approach and proven tracks, we&apos;ll take your business strategy
            to the next level.
          </p>
        </div>
        <div className='skills__technologies__icons'>
          {data.technologies.map((el, i) => (
            <div className='skills__technologies__icon' key={i}>
              {el.icon}
              <div>{el.name}</div>
            </div>
          ))}
        </div>
      </div>
      <div className='skills__contact-us'>
        <div className='skills__contact-us__card'>
          <h3>Ready to Discuss Your Project?</h3>
          <p>Contact us today to best estimate your project.</p>
          <Link href='/#contact-us'>
            <button className='button white'>estimate my idea</button>
          </Link>
        </div>
      </div>
    </section>
  )
}
