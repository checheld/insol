'use client'

import { useEffect } from 'react'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

const timing = {
  duration: 320,
  iterations: 1
}

export default function Services() {
  useEffect(() => {
    const details = document.querySelectorAll('details')
    details.forEach(detail => {
      detail.addEventListener('click', e => {
        const height = detail.children[1].clientHeight
        if (detail.hasAttribute('open')) {
          e.preventDefault() // stop the default behavior, meaning - the hiding
          detail.children[1].animate(
            [
              { opacity: 0.3, transform: 'translateY(0)', height: `${height}px` },
              { opacity: 0, transform: `translateY(-${height}px)`, height: '0' }
            ],
            timing
          )
          setTimeout(() => {
            // only after the animation finishes, close the element
            detail.removeAttribute('open')
          }, 300)
        } else
          detail.children[1].animate(
            [
              { opacity: 0, transform: `translateY(-${height}px)`, height: '0' },
              { opacity: 1, transform: 'translateY(0)', height: `${height}px` }
            ],
            timing
          )
      })
    })
  })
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
