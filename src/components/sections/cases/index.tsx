'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Arrows from '../../Arrows'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function CasesCarousel() {
  const projects = data.projects
  const [index, setIndex] = useState(0)
  return (
    <section className='carousel'>
      <h2>Cases</h2>
      <div className='carousel__container'>
        <div className='carousel__card' key={index}>
          <div className='carousel__card__wrapper'>
            <h3>{projects[index].name}</h3>
            <div className='carousel__card__info'>
              <div className='carousel__card__info__item year'>
                <span className='carousel__card__info__item__title'>Year</span>
                <hr />
                <span className='carousel__card__info__item__text'>{projects[index].year}</span>
              </div>
              <div className='carousel__card__info__item type'>
                <span className='carousel__card__info__item__title'>Project type</span>
                <hr />
                <span className='carousel__card__info__item__text'>{projects[index].type}</span>
              </div>
            </div>
            <p>{projects[index].description}</p>
            <div className='carousel__card__tags'>
              {projects[index].tags.map((tag, index) => (
                <span key={index}>{tag}</span>
              ))}
            </div>
          </div>
          <div className='carousel__card__button'>
            <Link href={`/cases/case/?${index}`}>
              <button className='button transparent'>
                <span>Explore the Project</span>
                <Icons.Arrow />
              </button>
            </Link>
          </div>
        </div>
        <Arrows index={index} setIndex={setIndex} length={projects.length} />
      </div>
      <Image src={projects[index].image} alt='cases' width={605} height={493} key={index} />
    </section>
  )
}
