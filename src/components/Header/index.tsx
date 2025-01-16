'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function Header() {
  const [prevScrollPosition, setPrevScrollPosition] = useState(0)
  const [color, setColor] = useState('transparent')
  const [isHide, setIsHide] = useState(false)

  useEffect(() => {
    const checkScrollPosition = () => {
      window.pageYOffset > 90 ? setColor('grey') : setColor('transparent')
    }
    window.addEventListener('scroll', checkScrollPosition)

    return () => window.removeEventListener('scroll', checkScrollPosition)
  }, [])

  useEffect(() => {
    const checkScrollDirection = () => {
      const scrollPosition = document.documentElement.scrollTop

      if (scrollPosition > prevScrollPosition) {
        setIsHide(true)
      } else {
        setIsHide(false)
      }

      setPrevScrollPosition(scrollPosition)
    }

    window.addEventListener('scroll', checkScrollDirection)

    return () => window.removeEventListener('scroll', checkScrollDirection)
  }, [prevScrollPosition])

  return (
    <div className={`header ${color} ${isHide ? 'hide' : ''}`}>
      <Link href='/'>
        <Icons.Logo />
      </Link>
      <div className='header__container'>
        <Link href='/about'>About</Link>
        <Link href='/services'>Services</Link>
        <Link href='/cases'>Cases</Link>
        <Link href='#contact-us'>
          <button className='button transparent' children='Hire InSol Group' />
        </Link>
      </div>
    </div>
  )
}
