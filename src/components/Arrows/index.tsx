import { FC } from 'react'
import Icons from '@/common/icons'
import './styles.sass'

interface IProps {
  handleNext: () => void
  handlePrev: () => void
  disableNext?: boolean
  disablePrev?: boolean
}

const Arrows: FC<IProps> = ({ handleNext, handlePrev, disableNext, disablePrev }) => {
  return (
    <div className='arrows'>
      <button className={`arrows__left ${disablePrev && 'disabled'}`} onClick={handlePrev}>
        <div className='arrows__circle' />
        <div className='arrows__left__arrow'>
          <Icons.FeedbackArrow />
        </div>
      </button>
      <button className={`arrows__right ${disableNext && 'disabled'}`} onClick={handleNext}>
        <div className='arrows__circle' />
        <div className='arrows__right__arrow'>
          <Icons.FeedbackArrow />
        </div>
      </button>
    </div>
  )
}

export default Arrows
