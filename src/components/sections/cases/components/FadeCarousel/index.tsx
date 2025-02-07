'use client'

import { useState } from 'react'
import Image from 'next/image'
import CarouselCard from '../Card'
import Arrows from '@/components/Arrows'
import data from '@/common/data'

export default function FadeCarousel() {
  const projects = data.projects
  const [index, setIndex] = useState(0)

  const handleNext = () => {
    if (index !== projects.length - 1) setIndex(index + 1)
    else setIndex(0)
  }

  const handlePrev = () => {
    if (index !== 0) setIndex(index - 1)
    else setIndex(projects.length - 1)
  }

  return (
    <>
      <div className='carousel__fade'>
        <CarouselCard project={projects[index]} index={index} isActive />
        <Arrows handleNext={handleNext} handlePrev={handlePrev} />
      </div>
      <Image src={projects[index].image} alt='cases' width={605} height={493} key={index} />
    </>
  )
}
