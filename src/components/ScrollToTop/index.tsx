'use client'

import Icons from '@/common/icons'
import './styles.sass'

export default function ScrollToTop() {
  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

  return (
    <div className='scrollToTop' onClick={scrollToTop}>
      <div className='scrollToTop__circle' />
      <div className='scrollToTop__arrow'>
        <Icons.FeedbackArrow />
      </div>
    </div>
  )
}
