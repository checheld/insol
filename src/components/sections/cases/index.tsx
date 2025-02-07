import FadeCarousel from './components/FadeCarousel'
import ScrollCarousel from './components/ScrollCarousel'
import './styles.sass'
import './media.sass'

export default function CasesCarousel() {
  return (
    <section className='carousel'>
      <h2>Cases</h2>
      <ScrollCarousel />
      <FadeCarousel />
    </section>
  )
}
