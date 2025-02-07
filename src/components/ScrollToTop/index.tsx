'use client'

import { useEffect, useState } from 'react'
import Icons from '@/common/icons'
import './styles.sass'

export default function ScrollToTop() {
  const [isHide, setIsHide] = useState(true)

  useEffect(() => {
    const handleCheckScroll = () => {
      window.scrollY < 50 ? setIsHide(true) : setIsHide(false)
    }
    window.addEventListener('scroll', handleCheckScroll)

    return () => window.removeEventListener('scroll', handleCheckScroll)
  })

  const scrollToTop = () =>
    window.scrollTo({
      top: 1, // not 0 because of safari top bar behavior
      behavior: 'smooth'
    })

  return (
    <div className={`scrollToTop ${isHide && 'hide'}`} onClick={scrollToTop}>
      <div className='scrollToTop__circle' />
      <div className='scrollToTop__arrow'>
        <Icons.FeedbackArrow />
      </div>
    </div>
  )
}
