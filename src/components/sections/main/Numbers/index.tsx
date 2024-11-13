'use client'

import { useEffect } from 'react';
import MainCircles from './components/MainCircles';
import ProjectsCircle from './components/ProjectsCircle';
import YearsCircle from './components/YearsCircle';
import './styles.sass'

export default function TalkNumbers() {

  //   const container = document.querySelector('.talk-numbers')
  //   const changedNumbers = document.querySelectorAll('.changed-numbers')
  //   const numberTop = container?.getBoundingClientRect().top
  //   const start = +
  //     useEffect(() => {
  //       window.addEventListener('scroll', function onScroll() {
  //         if (this.window.pageYOffset > numberTop! - window.innerHeight(/2) {

  //         })
  //     })
  // }, [])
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