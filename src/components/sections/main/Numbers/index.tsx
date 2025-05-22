'use client'

import Link from 'next/link'
import MainCircles from './components/MainCircles'
import ProjectsCircle from './components/ProjectsCircle'
import YearsCircle from './components/YearsCircle'
import Download from '@/components/Download'
import useChangeNumbers from '@/common/hooks/useChangeNumbers'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function TalkNumbers() {
  useChangeNumbers('.talk-numbers', '.changed-numbers')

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
            <h2>{'why should you \nchoose us?'}</h2>
            {/* <div>
              <Link href='/about'>
                <button className='button terracotta'>
                  <span> learn about us</span>
                  <Icons.Arrow />
                </button>
              </Link>
              <Download />
            </div> */}
          </div>
          <div className='talk-numbers__approach__text'>
            <p>
              Business <span>audit before agreement -</span>&nbsp;
              <br />
              We analyze your needs and processes to identify&nbsp;
              <br />
              opportunities for automation and optimization.
            </p>
            <p>
              <span>Expertise Beyond Tech Skills -</span>&nbsp;
              <br />
              We select professionals who deeply understand&nbsp;
              <br />
              your industry, not just the tools.
            </p>
          </div>
          {/* <div className='talk-numbers__links'>
            <Download />
            <Link href='/about'>
              <button className='button terracotta'>
                <span> learn about us</span>
                <Icons.Arrow />
              </button>
            </Link>
          </div> */}
        </div>
      </div>
    </section>
  )
}
