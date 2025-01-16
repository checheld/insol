'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import MainCircles from './components/MainCircles'
import ProjectsCircle from './components/ProjectsCircle'
import YearsCircle from './components/YearsCircle'
import Download from '@/components/Download'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function TalkNumbers() {
  useEffect(() => {
    const container = document.querySelector('.talk-numbers')
    const changedNumbers = document.querySelectorAll('.changed-numbers')
    if (container && changedNumbers) {
      const containerTop = container.getBoundingClientRect().top
      window.addEventListener('scroll', function onScroll() {
        if (window.pageYOffset > containerTop - window.innerHeight / 2) {
          this.removeEventListener('scroll', onScroll)
          changedNumbers.forEach(number => {
            const speed = Number((number as HTMLElement).dataset.speed)
            const interval = setInterval(function () {
              let start = Number(number.innerHTML)
              number.innerHTML = String(++start)
              const end = Number((number as HTMLElement).dataset.end)
              if (start == end) clearInterval(interval)
            }, speed)
          })
        }
      })
    }
  }, [])

  return (
    <section className='talk-numbers'>
      <div className='talk-numbers__wrapper'>
        <h2>let’s talk numbers!</h2>
        <div className='talk-numbers__circles'>
          <div className='talk-numbers__container'>
            <MainCircles />
            <ProjectsCircle />
            <div className='talk-numbers__circles__secondary' />
          </div>
          <YearsCircle />
        </div>
        <div className='talk-numbers__approach'>
          <div className='talk-numbers__approach__container'>
            <h2>{'why you should \nchoose us?'}</h2>
            <div>
              <Link href='/about'>
                <button className='button terracotta'>
                  <span> learn about us</span>
                  <Icons.Arrow />
                </button>
              </Link>
              <Download />
            </div>
          </div>
          <div className='talk-numbers__approach__text'>
            <p>
              Business audit <span>before the agreement -</span>&nbsp;
              <br />
              we listen to and detect customer&#x27;s needs, analyze his business processes&nbsp;
              <br />
              and automate these processes.
            </p>
            <p>
              <span>A unique motivating employees approach</span>
              <br />
              We set a percentage depending on activity and participation in the team,
              <br />
              which is used to calculate the employee’s income from income from his project.
            </p>
            <p>
              We choose to join the team those specialists whose strengths are not in tech
              tools,&nbsp;
              <br />
              but in <span>the level of immersion</span> in the customer’s business area.
            </p>
          </div>
          <div className='talk-numbers__links'>
            <Download />
            <Link href='/about'>
              <button className='button terracotta'>
                <span> learn about us</span>
                <Icons.Arrow />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
