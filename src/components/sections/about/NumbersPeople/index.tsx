'use client'

import Image from 'next/image'
import useChangeNumbers from '@/common/hooks/useChangeNumbers'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function NumbersPeople() {
  useChangeNumbers('.numbers-people__numbers', '.numbers-people__numbers__item__number')

  return (
    <section className='numbers-people'>
      <div className='numbers-people__wrapper'>
        <div className='numbers-people__numbers'>
          {data.numbers.map((el, i) => (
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
            {data.people.map((el, i) => (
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
