import Image from 'next/image'
import './styles.sass'
import Icons from '@/common/icons'
// import './media.sass'

const items = [
  {
    icon: <Icons.Trust />,
    title: 'Trust',
    text: 'We cultivate relationships built on mutual trust among team members and partners, genuinely believing in our abilities and providing support to one another.'
  },
  {
    icon: <Icons.Respect />,
    title: 'Respect',
    text: 'We value and respect each team member, consider their opinions, and strive to foster understanding.'
  },
  {
    icon: <Icons.Creativity />,
    title: 'Creativity',
    text: 'We promote creativity, innovation, and actively seek out novel approaches to enhance our work. We are receptive to fresh ideas and eager to tackle new challenges.'
  },
  {
    icon: <Icons.Support />,
    title: 'Support',
    text: 'We consistently assist one another in reaching shared goals and endeavor to create a positive environment for the growth of each team member.'
  },
  {
    icon: <Icons.Unity />,
    title: 'Unity',
    text: 'We are a cohesive team, prepared to tackle challenges collectively. We support and encourage one another, strengthening our bonds.'
  }
]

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
          {items.map((el, index) => (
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
