import Link from 'next/link'
import { IProject } from '@/common/interfaces'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

interface IProps {
  project: IProject
  index: number
  isActive?: boolean
}

export default function CarouselCard({ project, index, isActive }: IProps) {
  return (
    <div className={`carousel-card ${isActive ? 'active' : 'passive'}`} key={index}>
      <div className='carousel-card__wrapper'>
        <h3>{project.name}</h3>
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
        <p>{project.description}</p>
        <div className='carousel-card__tags'>
          {project.tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>
      </div>
      <div className='carousel-card__button'>
        <Link href={`/cases/case/?${index}`}>
          <button className='button transparent'>
            <span>Explore the Project</span>
            <Icons.Arrow />
          </button>
        </Link>
      </div>
    </div>
  )
}
