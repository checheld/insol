import Link from 'next/link'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

const technologies = [
  {
    icon: <Icons.aws />,
    name: 'aws'
  },
  {
    icon: <Icons.azure />,
    name: 'azure'
  },
  {
    icon: <Icons.net />,
    name: '.net'
  },
  {
    icon: <Icons.nodejs />,
    name: 'node.js'
  },
  {
    icon: <Icons.react />,
    name: 'react.js'
  },
  {
    icon: <Icons.angular />,
    name: 'angular'
  },
  {
    icon: <Icons.msSQL />,
    name: 'ms sql'
  },
  {
    icon: <Icons.postgresql />,
    name: 'postgresql'
  }
]

const skills = [
  {
    title: 'automation',
    description: 'of client business processes',
    identifier: 'automation'
  },
  {
    title: 'increase in income',
    description: 'development with a minimum budget and high efficiency',
    identifier: 'income'
  },
  {
    title: 'app sales',
    description: 'reputation application',
    identifier: 'sales'
  },
  {
    title: 'unique specialists',
    description: 'tailored to client requests',
    identifier: 'specialists'
  },
  {
    title: 'reduction of budget and time',
    description: 'for in-house search',
    identifier: 'reduction'
  },
  {
    title: 'development delegation',
    description: 'to the IT team',
    identifier: 'development'
  }
]

export default function Skills() {
  return (
    <section className='skills'>
      <div className='skills__list'>
        <div className='skills__list__wrapper'>
          <h2>customer needs we solve</h2>
          <div className='skills__list__container'>
            {skills.map((el, i) => (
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
          {technologies.map((el, i) => (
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
          <Link href='/about'>
            <button className='button white'>estimate my idea</button>
          </Link>
        </div>
      </div>
    </section>
  )
}
