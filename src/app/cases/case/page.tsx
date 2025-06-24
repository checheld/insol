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

export default function CasePage() {
  const params = useSearchParams()
  const identifier = String(params).slice(0, -1)
  const project = data.projects.find(el => el.identifier === identifier)
  const {
    name,
    tags,
    year,
    type,
    problem,
    case: { numbers, offer, quote, author }
  } = project!

  return (
    <section className='case'>
      <div className='case__top-banner' />
      <div className='case__card'>
        <div className='case__card__wrapper'>
          <div className='case__card__title'>
            <h1>{name}</h1>
            <div className='carousel-card__tags'>
              <div className='carousel-card__tags'>
                {tags.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
          <div className='carousel-card__info'>
            <div className='carousel-card__info__item year'>
              <span className='carousel-card__info__item__title'>Year</span>
              <hr />
              <span className='carousel-card__info__item__text'>{year}</span>
            </div>
            <div className='carousel-card__info__item type'>
              <span className='carousel-card__info__item__title'>Project type</span>
              <hr />
              <span className='carousel-card__info__item__text'>{type}</span>
            </div>
          </div>
          <div className='case__card__problem'>
            <h2>Request / Problem</h2>
            <span>
              {Object.keys(problem).map((el, key) =>
                el.includes('span') ? (
                  <span key={key}>{problem[el as keyof typeof problem]}</span>
                ) : (
                  <b key={key}>{problem[el as keyof typeof problem]}</b>
                )
              )}
            </span>
          </div>
        </div>
      </div>
      <div className='case__container'>
        <div className='case__info'>
          <div className='case__info__numbers'>
            {numbers.map((number, index) => (
              <div className='case__info__number' key={index}>
                <div>
                  {number.number}
                  {number.subtitle && <span>{number.subtitle}</span>}
                </div>
                <span>{number.text}</span>
              </div>
            ))}
            {quote && (
              <div className='case__info__quote desktop'>
                <blockquote>{quote}</blockquote>
                <p>{author}</p>
              </div>
            )}
          </div>
          <div className='case__info__offer'>
            <h3>Initial offer from our side</h3>
            <hr />
            <p>
              {Object.keys(offer.description).map((el, key) =>
                el.includes('span') ? (
                  <span key={key}>{offer.description[el as keyof typeof offer.description]}</span>
                ) : (
                  <b key={key}>{offer.description[el as keyof typeof offer.description]}</b>
                )
              )}
            </p>
            <Icons.FeedbackArrow />
            <h3>Technologies</h3>
            <hr />
            <p>{offer.technologies}</p>
            <Icons.FeedbackArrow />
            <h3>Results</h3>
            <hr />
            <p>{offer.results}</p>
            {offer.review && (
              <>
                <Icons.FeedbackArrow />
                <h3>Customer’s review</h3>
                <hr />
                <div className='case__info__quote mobile'>
                  <blockquote>{quote}</blockquote>
                </div>
                <em>{offer.review}</em>
                <p className='case__info__quote__author'>{author}</p>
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
