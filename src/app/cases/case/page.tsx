'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import ContactUs from '@/components/sections/main/ContactUs'
import data from '@/common/data'
import Icons from '@/common/icons'
import '@/components/sections/cases/components/Card/styles.sass'
import '@/components/sections/cases/components/Card/media.sass'
import './styles.sass'
import './media.sass'

export default function CasesCarousel() {
  const params = useSearchParams()
  const index = Number(String(params).slice(0)[0])
  const project = data.projects[index]

  return (
    <section className='case'>
      <div className='case__top-banner' />
      <div className='case__card'>
        <div className='case__card__wrapper'>
          <div className='case__card__title'>
            <h1>{project.name}</h1>
            <div className='carousel-card__tags'>
              <div className='carousel-card__tags'>
                {project.tags.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
          <div className='carousel-card__info'>
            <div className='carousel-card__info__item year'>
              <span className='carousel-card__info__item__title'>Year</span>
              <hr />
              <span className='carousel-card__info__item__text'>{project.year}</span>
            </div>
            <div className='carousel-card__info__item type'>
              <span className='carousel-card__info__item__title'>Project type</span>
              <hr />
              <span className='carousel-card__info__item__text'>{project.type}</span>
            </div>
          </div>
          <div className='case__card__problem'>
            <h2>Request / Problem</h2>
            <span>{project.problem}</span>
            <b>{project.problemStrong}</b>
          </div>
        </div>
      </div>
      <div className='case__container'>
        <div className='case__info'>
          <div className='case__info__numbers'>
            {project.case.numbers.map((number, index) => (
              <div className='case__info__number' key={index}>
                <div>
                  {number.number}
                  {number.subtitle && <span>{number.subtitle}</span>}
                </div>
                <span>{number.text}</span>
              </div>
            ))}
            <div className='case__info__quote desktop'>
              <blockquote>{project.case.quote}</blockquote>
              <p>{project.case.author}</p>
            </div>
          </div>
          <div className='case__info__offer'>
            <h3>Initial offer from our side</h3>
            <hr />
            <p>{project.case.offer.description}</p>
            <Icons.FeedbackArrow />
            <h3>Technologies</h3>
            <hr />
            <p>{project.case.offer.technologies}</p>
            <Icons.FeedbackArrow />
            <h3>Results</h3>
            <hr />
            <p>{project.case.offer.results}</p>
            {project.case.offer.review && (
              <>
                <Icons.FeedbackArrow />
                <h3>Customer’s review</h3>
                <hr />
                <div className='case__info__quote mobile'>
                  <blockquote>{project.case.quote}</blockquote>
                </div>
                <em>{project.case.offer.review}</em>
                <p className='case__info__quote__author'>{project.case.author}</p>
              </>
            )}
          </div>
        </div>
        <div className='case__button'>
          <Link href='/cases'>
            <button className='button terracotta'>
              <span>Explore more Projects</span>
              <Icons.Arrow />
            </button>
          </Link>
        </div>
        <ContactUs />
      </div>
    </section>
  )
}
