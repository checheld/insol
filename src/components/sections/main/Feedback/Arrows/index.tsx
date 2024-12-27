import { FC } from 'react'
import Icons from '@/common/icons'
import './styles.sass'

interface IProps {
  index: number
  setIndex: (index: number) => void
  length: number
}

const Arrows: FC<IProps> = ({ index, setIndex, length }) => {
  const handleNext = () => {
    if (index !== length - 1) setIndex(index + 1)
    else setIndex(0)
  }

  const handlePrev = () => {
    if (index !== 0) setIndex(index - 1)
    else setIndex(length - 1)
  }

  return (
    <div className='arrows'>
      <button className='arrows__left' onClick={handlePrev}>
        <div className='arrows__circle' />
        <div className='arrows__left__arrow'>
          <Icons.FeedbackArrow />
        </div>
      </button>
      <button className='arrows__right' onClick={handleNext}>
        <div className='arrows__circle' />
        <div className='arrows__right__arrow'>
          <Icons.FeedbackArrow />
        </div>
      </button>
    </div>
  )
}

export default Arrows
