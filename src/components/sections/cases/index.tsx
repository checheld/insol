'use client'

import { useState } from 'react'
import Image from 'next/image'
import CarouselCard from './Card'
import Arrows from '../../Arrows'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function CasesCarousel() {
  const projects = data.projects
  const [index, setIndex] = useState(0)
  return (
    <section className='carousel'>
      <h2>Cases</h2>
      <div className='carousel__container'>
        <CarouselCard project={projects[index]} index={index} />
        <Arrows index={index} setIndex={setIndex} length={projects.length} />
      </div>
      <Image src={projects[index].image} alt='cases' width={605} height={493} key={index} />
    </section>
  )
}
