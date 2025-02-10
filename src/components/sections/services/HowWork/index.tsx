'use client'

import { useEffect, useMemo, useState } from 'react'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function HowWork() {
  const array = data.howWeWork
  const numbers = [1, 2, 3, 4, 5, 6]
  const isMobile = useMemo(() => typeof window !== 'undefined' && window.outerWidth < 740, [])
  const [firstArr] = useState(array.slice(0, 3))
  const [secArr, setSecArr] = useState(array.slice(3, 6))

  useEffect(() => {
    isMobile && setSecArr(array)
  }, [array, isMobile])

  return (
    <section className='how-work'>
      <h2>How We Work</h2>
      <div className='how-work__container'>
        <div className='how-work__container__first'>
          {firstArr.map((el, i) => (
            <div className='how-work__item' key={i}>
              <h5>{el.title}</h5>
              <p>{el.description}</p>
            </div>
          ))}
        </div>
        <div className='how-work__container__line'>
          <div className='how-work__container__line__image' />
          <div className='how-work__container__line__numbers'>
            {numbers.map((el, i) => (
              <div className='how-work__container__line__numbers__wrapper' key={i}>
                <div className='how-work__container__line__number'>{el}</div>
                <div className='how-work__container__line__pointer pointer'>
                  <hr />
                  <div className='how-work__container__line__pointer__dot pointer__dot' />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className='how-work__container__sec'>
          {secArr.map((el, i) => (
            <div className='how-work__item' key={i}>
              <h5>{el.title}</h5>
              <p>{el.description}</p>
              <div className='how-work__container__line__number number-mobile'>{i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
