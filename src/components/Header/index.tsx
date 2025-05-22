'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import HeaderMenu from './HeaderMenu'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function Header() {
  const [prevScrollPosition, setPrevScrollPosition] = useState(0)
  const [color, setColor] = useState('transparent')
  const [isHide, setIsHide] = useState(false)

  useEffect(() => {
    window.pageYOffset > 0 ? setColor('grey') : setColor('transparent')

    const checkScrollPosition = () => {
      // not 0 because of safari top bar behavior
      window.pageYOffset > 1 ? setColor('grey') : setColor('transparent')
    }
    window.addEventListener('scroll', checkScrollPosition)

    return () => window.removeEventListener('scroll', checkScrollPosition)
  }, [])

  useEffect(() => {
    const checkScrollDirection = () => {
      const scrollPosition = document.documentElement.scrollTop

      if (scrollPosition > prevScrollPosition) setIsHide(true)
      else setIsHide(false)

      setPrevScrollPosition(scrollPosition)
    }

    window.addEventListener('scroll', checkScrollDirection)

    return () => window.removeEventListener('scroll', checkScrollDirection)
  }, [prevScrollPosition])

  const handleOpen = () => {
    const menu = document.getElementById('menu')
    const body = document.getElementsByTagName('body')[0]
    menu!.classList.add('expand')
    body.style.overflow = 'hidden'
  }

  return (
    <>
      <div className={`header ${color} ${isHide ? 'hide' : ''}`}>
        <Link href='/'>
          <Icons.Logo />
        </Link>
        <div className='header__container'>
          {/* <Link className='header__container link' href='/about'>
            About
          </Link> */}
          <Link className='header__container link' href='/services'>
            Services
          </Link>
          {/* <Link className='header__container link' href='/cases'>
            Cases
          </Link> */}
          <Link href='#contact-us'>
            <button className='button transparent' children='Hire InSol Group' />
          </Link>
          <div className='header__container__burger' onClick={handleOpen}>
            <Icons.Burger />
          </div>
        </div>
      </div>
      <HeaderMenu />
    </>
  )
}
