'use client'

import { useState } from 'react'
import Arrows from '../../../Arrows'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function Feedback() {
  const feedback = data.feedback
  const [index, setIndex] = useState(0)

  const handleNext = () => {
    if (index !== feedback.length - 1) setIndex(index + 1)
    else setIndex(0)
  }

  const handlePrev = () => {
    if (index !== 0) setIndex(index - 1)
    else setIndex(feedback.length - 1)
  }

  return (
    <section className='feedback'>
      <div className='feedback__wrapper'>
        <h2>Feedback From Our Clients</h2>
        <hr />
        <div className='feedback__container' key={index}>
          <div className='feedback__quote'>
            <div className='feedback__quote__wrapper'>
              <blockquote>{`“ ${feedback[index].quote} ” —`}</blockquote>
              <p>{feedback[index].name}</p>
            </div>
          </div>
          <em>{feedback[index].text}</em>
          <p className='feedback__author'>{feedback[index].name}</p>
        </div>
        <Arrows handleNext={handleNext} handlePrev={handlePrev} />
      </div>
    </section>
  )
}
