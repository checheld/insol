'use client'

import { useEffect } from 'react';
import MainCircles from './components/MainCircles';
import ProjectsCircle from './components/ProjectsCircle';
import YearsCircle from './components/YearsCircle';
import './styles.sass'

export default function TalkNumbers() {

  useEffect(() => {
    const container = document.querySelector('.talk-numbers')
    const changedNumbers = document.querySelectorAll('.changed-numbers')
    if (container && changedNumbers) {
      const containerTop = container.getBoundingClientRect().top
      window.addEventListener('scroll', function onScroll() {
        if (window.pageYOffset > containerTop - window.innerHeight / 2) {
          this.removeEventListener('scroll', onScroll);
          changedNumbers.forEach((number) => {
            const speed = Number((number as HTMLElement).dataset.speed)
            const interval = setInterval(function () {
              let start = Number(number.innerHTML)
              number.innerHTML = String(++start)
              const end = Number((number as HTMLElement).dataset.end)
              if (start == end) clearInterval(interval);
            }, speed);
          })
        }
      });
    }
  }, [])

  return (
    <section className='talk-numbers'>
      <h2>let’s talk numbers!</h2>
      <div className='talk-numbers__circles'>
        <div className='talk-numbers__container'>
          <MainCircles />
          <ProjectsCircle />
          <div className='talk-numbers__circles__secondary' />
        </div>
        <YearsCircle />
      </div>
      <div className='talk-numbers__approach'></div>
    </section>
  );
}