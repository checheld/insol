'use client'

import Image from 'next/image'
import useChangeNumbers from '@/common/hooks/useChangeNumbers'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

const numbers = [
  {
    number: 100,
    speed: 20,
    isPlus: true,
    text: 'projects \nper team'
  },
  {
    number: 30,
    speed: 67,
    isPlus: true,
    text: 'satisfied \ncustomers'
  },
  {
    number: 14,
    speed: 143,
    isPlus: false,
    text: 'years of FOUNDER \nexperience \nin the IT area'
  },
  {
    number: 14,
    speed: 143,
    isPlus: false,
    text: 'COUNTRIES'
  },
  {
    number: 50,
    speed: 40,
    isPlus: true,
    text: 'projects \nper founder'
  }
]

const people = [
  {
    photo: '/images/ceo.png',
    name: 'Brad Pitt',
    position: 'CEO',
    instagram: '',
    linkedin: ''
  },
  {
    photo: '/images/coo.png',
    name: 'Elon Musk',
    position: 'COO',
    instagram: '',
    linkedin: ''
  },
  {
    photo: '/images/sales.png',
    name: 'Taylor Swift',
    position: 'Sales Manager',
    instagram: '',
    linkedin: ''
  },
  {
    photo: '/images/cto.png',
    name: 'Johnny Depp',
    position: 'CTO',
    instagram: '',
    linkedin: ''
  },
  {
    photo: '/images/techlead.png',
    name: 'Justin Timberlake',
    position: 'Technical Leader',
    instagram: '',
    linkedin: ''
  }
]
export default function NumbersPeople() {
  useChangeNumbers('.numbers-people__numbers', '.numbers-people__numbers__item__number')

  return (
    <section className='numbers-people'>
      <div className='numbers-people__wrapper'>
        <div className='numbers-people__numbers'>
          {numbers.map((el, i) => (
            <div className='numbers-people__numbers__item' key={i}>
              <div className='numbers-people__numbers__item__container'>
                <div>
                  <span
                    className='numbers-people__numbers__item__number'
                    data-end={el.number}
                    data-speed={el.speed}
                  >
                    0
                  </span>
                  {el.isPlus && <span className='numbers-people__numbers__item__plus'>+</span>}
                </div>
                <p>{el.text}</p>
              </div>
              <hr />
            </div>
          ))}
        </div>
        <hr className='numbers-people__bottom-line' />
        <div className='numbers-people__people'>
          <h2>InSol People</h2>
          <div className='numbers-people__people__container'>
            {people.map((el, i) => (
              <div className='numbers-people__people__item' key={i}>
                <Image src={el.photo} alt={el.position} width={210} height={210} />
                <div>
                  <span className='numbers-people__people__item__name'>{el.name}</span>
                  <br />
                  <span className='numbers-people__people__item__position'>{el.position}</span>
                </div>
                <div className='numbers-people__people__item__links'>
                  <a href='' target='_blank'>
                    <Icons.At />
                  </a>
                  <a href='' target='_blank'>
                    <Icons.LinkedinSmall />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
