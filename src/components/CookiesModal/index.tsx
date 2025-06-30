'use client'

import { useEffect, useState } from 'react'
import { getCookie, setCookie } from '@/common/utils/cookies'
import './styles.sass'
import './media.sass'

export default function CookiesModal() {
  const [isShow, setIsShow] = useState(false)

  useEffect(() => {
    const isHadSession = getCookie()

    if (isHadSession) setIsShow(false)
    else setIsShow(true)
  }, [])

  const handleClick = (isAccept: boolean) => {
    setIsShow(false)
    setCookie(isAccept)
  }

  return (
    <div className={`cookies-modal ${!isShow && 'hidden'}`}>
      <div className='cookies-modal__container'>
        <p>
          This site is using cookies to improve your visiting experience.&nbsp;
          <a href='/privacy' target='_blank'>
            Privacy Policy
          </a>
        </p>
        <div className='cookies-modal__buttons'>
          <button className='button terracotta' onClick={() => handleClick(true)}>
            <span>accept</span>
          </button>
          <button className='button terracotta' onClick={() => handleClick(false)}>
            <span>decline</span>
          </button>
        </div>
      </div>
    </div>
  )
}
