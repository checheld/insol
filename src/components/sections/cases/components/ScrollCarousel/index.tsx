'use client'

import { useEffect, useRef, useState } from 'react'
import CarouselCard from '../Card'
import Arrows from '@/components/Arrows'
import data from '@/common/data'

const timing = {
  duration: 1000,
  iterations: 1,
  fill: 'both' as FillMode
}

interface IProps {
  index: number
  setIndex: (index: number) => void
}

export default function ScrollCarousel({ index, setIndex }: IProps) {
  const ref = useRef<HTMLDivElement>(null)
  const projects = data.projects
  const [isDisableNext, setIsDisableNext] = useState(false)
  const [isDisablePrev, setIsDisablePrev] = useState(false)

  const handleNext = () => {
    if (index !== projects.length - 1) {
      setIsDisableNext(false)
      setIndex(index + 1)
      ref!.current!.animate(
        [
          { transform: `translateX(-${index * 90}vw)` },
          { transform: `translateX(-${index * 90 + 90}vw)` }
        ],
        timing
      )
    } else setIsDisableNext(true)
  }

  const handlePrev = () => {
    if (index !== 0) {
      setIsDisablePrev(false)
      setIndex(index - 1)
      ref!.current!.animate(
        [
          { transform: `translateX(-${index * 90}vw)` },
          { transform: `translateX(${90 - index * 90}vw)` }
        ],
        timing
      )
    } else setIsDisablePrev(true)
  }

  useEffect(() => {
    const refCurrent = ref.current! // important for removeEventListener working correctly
    let touchStart: { x: number } | null, touchPosition: { x: number } | null
    const handleTouchStart = (e: TouchEvent) => {
      touchStart = { x: e.touches[0].clientX }
    }
    const handleTouchMove = (e: TouchEvent) => {
      touchPosition = { x: e.touches[0].clientX }
    }
    const handleScroll = () => {
      if (touchStart && touchPosition) {
        if (touchStart.x > touchPosition.x) handleNext()
        else if (touchStart.x < touchPosition.x) handlePrev()
        touchStart = null
        touchPosition = null
      }
    }
    refCurrent.addEventListener('touchstart', handleTouchStart)
    refCurrent.addEventListener('touchmove', handleTouchMove)
    refCurrent.addEventListener('touchend', handleScroll)

    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener('touchstart', handleTouchStart)
        refCurrent.removeEventListener('touchmove', handleTouchMove)
        refCurrent.removeEventListener('touchend', handleScroll)
      }
    }
  }, [ref, index])

  useEffect(() => {
    if (index === projects.length - 1) setIsDisableNext(true)
    else if (index === 0) setIsDisablePrev(true)
    else {
      setIsDisableNext(false)
      setIsDisablePrev(false)
    }
  }, [index])

  return (
    <div className='carousel__scroll'>
      <div ref={ref} className='carousel__scroll__cards'>
        {projects.map((el, i) => (
          <div key={i}>
            <CarouselCard project={el} index={index} isActive={i === index} />
          </div>
        ))}
      </div>
      <div className='carousel__scroll__arrows'>
        <Arrows
          handleNext={handleNext}
          handlePrev={handlePrev}
          disableNext={isDisableNext}
          disablePrev={isDisablePrev}
        />
      </div>
    </div>
  )
}
