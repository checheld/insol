'use client'

import { useEffect } from 'react'
import { openingAnimation } from '@/common/utils/openingAnimation'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function Services() {
  useEffect(() => {
    const details = document.querySelectorAll('.services__list__element details')

    details.forEach(detail => {
      detail.addEventListener('click', e => openingAnimation(detail, e, 20))
    })
  }, [])

  return (
    <section className='services'>
      <h2>Our Services</h2>
      <div className='services__list'>
        {data.services.map((el, i) => (
          <div className='services__list__element' key={i}>
            <details>
              <summary>
                <div>
                  {el.icon}
                  <h3>{el.name}</h3>
                </div>
              </summary>
              <p>{el.text}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  )
}
