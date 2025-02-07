import CarouselCard from '../Card'
import Arrows from '@/components/Arrows'
import data from '@/common/data'

interface IProps {
  index: number
  setIndex: (index: number) => void
}

export default function FadeCarousel({ index, setIndex }: IProps) {
  const projects = data.projects

  const handleNext = () => {
    if (index !== projects.length - 1) setIndex(index + 1)
    else setIndex(0)
  }

  const handlePrev = () => {
    if (index !== 0) setIndex(index - 1)
    else setIndex(projects.length - 1)
  }

  return (
    <div className='carousel__fade'>
      <CarouselCard project={projects[index]} index={index} isActive />
      <Arrows handleNext={handleNext} handlePrev={handlePrev} />
    </div>
  )
}
