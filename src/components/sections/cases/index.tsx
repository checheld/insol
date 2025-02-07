'use client'

import { useState } from 'react'
import Image from 'next/image'
import FadeCarousel from './components/FadeCarousel'
import ScrollCarousel from './components/ScrollCarousel'
import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function CasesCarousel() {
  const projects = data.projects
  const [index, setIndex] = useState(0)

  return (
    <section className='carousel'>
      <h2>Cases</h2>
      <ScrollCarousel index={index} setIndex={setIndex} />
      <FadeCarousel index={index} setIndex={setIndex} />
      <Image src={projects[index].image} alt='cases' width={605} height={493} key={index} />
    </section>
  )
}
