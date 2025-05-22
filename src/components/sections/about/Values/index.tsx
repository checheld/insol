import Image from 'next/image'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function Values() {
  return (
    <section className='values'>
      <div className='values__wrapper'>
        <div className='values__founder'>
          <div className='values__founder__text'>
            <blockquote>
              “ Clear communication <br />
              is the key to success ” —
            </blockquote>
            <em>
              When the customer and the dev team speak the same language and understand each other,
              this already represents half the progress towards achieving results.
            </em>
            <p>
              Tony,
              <br />
              Founder at InSol Group
            </p>
          </div>
          <Image src='/images/nachalnik.png' alt='team' width={370} height={370} />
        </div>
        <hr />
        <div className='values__container'>
          <div className='values__container__item'>
            <h6>
              Guided by <br />
              <span>Five core values</span>
            </h6>
            <p>
              Our values drive our success and empower us to bring ambitious projects to life. With
              InSol Group, your business is in capable and dedicated hands.
            </p>
          </div>
          {data.values.map((el, index) => (
            <div key={index} className='values__container__item'>
              {el.icon}
              <h3>{el.title}</h3>
              <p>{el.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
