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
              Our Team is Guided <br />
              <span>By five core values</span>
            </h6>
            <p>
              We believe that these values are instrumental in our success and in realizing
              ambitious projects. With us, your business will be in capable and skilled hands.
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
