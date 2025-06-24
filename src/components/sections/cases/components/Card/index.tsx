import Link from 'next/link'
import { IProject } from '@/common/interfaces'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

interface IProps {
  project: IProject
  isActive?: boolean
}

export default function CarouselCard({ project, isActive }: IProps) {
  const { name, year, type, problem, tags } = project
  return (
    <div className={`carousel-card ${isActive ? 'active' : 'passive'}`} key={project.identifier}>
      <div className='carousel-card__wrapper'>
        <h3>{name}</h3>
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
        <p>
          {Object.keys(problem).map((el, key) =>
            el.includes('span') ? (
              <span key={key}>{problem[el as keyof typeof problem]}</span>
            ) : (
              <b key={key}>{problem[el as keyof typeof problem]}</b>
            )
          )}
        </p>
        <div className='carousel-card__tags'>
          {tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>
      </div>
      <div className='carousel-card__button'>
        <Link href={`/cases/case/?${project.identifier}`}>
          <button className='button transparent'>
            <span>Explore the Project</span>
            <Icons.Arrow />
          </button>
        </Link>
      </div>
    </div>
  )
}
