'use client'

import { useEffect, useMemo, useState } from 'react'
import './styles.sass'
import './media.sass'

const audit = {
  title: 'Audit',
  description:
    'We begin with a thorough consultation to understand your business objectives, target audience, and specific requirements for the web platform.'
}
const designDevelopment = {
  title: 'Design & Development',
  description:
    'We transform your vision into reality by designing an intuitive user interface and developing robust functionality tailored to your needs.'
}
const launchSupport = {
  title: 'Launch & Support',
  description:
    'After successful testing, we deploy your web platform and provide continuous support, ensuring stability and reliability.'
}
const planning = {
  title: 'Planning',
  description:
    'Our team develops a comprehensive project roadmap with key functionalities, timelines, and budget to ensure a structured and efficient development process.'
}
const testing = {
  title: 'Testing',
  description:
    'Rigorous testing ensures optimal performance, security, and a seamless user experience across all devices and browsers.'
}
const feedbackImprovement = {
  title: 'Feedback & Improvement',
  description:
    'We actively collect and analyze your feedback to refine and enhance the platform, ensuring its continuous growth and alignment with your evolving business needs.'
}

export default function HowWork() {
  const numbers = [1, 2, 3, 4, 5, 6]
  const isMobile = useMemo(() => typeof window !== 'undefined' && window.outerWidth < 740, [])
  const [firstArr] = useState([audit, designDevelopment, launchSupport])
  const [secArr, setSecArr] = useState([planning, testing, feedbackImprovement])

  useEffect(() => {
    if (isMobile) {
      setSecArr([audit, planning, designDevelopment, testing, launchSupport, feedbackImprovement])
    }
  }, [isMobile])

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
