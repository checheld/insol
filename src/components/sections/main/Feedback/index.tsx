'use client'

import { useState } from 'react'
import Arrows from './Arrows'
import './styles.sass'
import './media.sass'

const feedback = [
  {
    quote: 'it was a really \npositive experience',
    name: 'Lukas Schmyrczyk, \nCo-Founder at SoTrusty',
    text: "We've really enjoyed working with InSol Group team. They joined our team and took initiative to understand everything and help lead the development of our project to make it what it is today. Overall, it was a really positive experience and we will consider working together again. Thank you!! :)"
  },
  {
    quote: 'it was, \nfine',
    name: 'Ivan Pavlenko, \nCo-Founder at SoKontora',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci atque non nostrum tempore expedita nesciunt. Recusandae repellat, quod at doloribus, necessitatibus dolores rerum minima molestiae placeat, deserunt quis error enim?'
  },
  {
    quote: "Hi, \nI'm Sven!",
    name: 'Sven Budwizer, \nFounder at Car Rental',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laboriosam hic corrupti quasi ipsum suscipit amet ipsam sint, delectus officiis praesentium facilis sunt dignissimos libero quam? Voluptatem molestiae exercitationem quam perferendis?'
  }
]

export default function Feedback() {
  const [index, setIndex] = useState(0)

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
        <Arrows index={index} setIndex={setIndex} length={feedback.length} />
      </div>
    </section>
  )
}
