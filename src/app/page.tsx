import ContactUs from '@/components/sections/main/ContactUs'
import Feedback from '@/components/sections/main/Feedback'
import Introducing from '@/components/sections/main/Introducing'
import TalkNumbers from '@/components/sections/main/Numbers'
import Services from '@/components/sections/main/Services'
import Skills from '@/components/sections/main/Skills'
import './styles/styles.sass'
import './styles/media.sass'

export default function HomePage() {
  return (
    <main className='main'>
      <Introducing />
      <Services />
      <Skills />
      <TalkNumbers />
      <div className='main__container'>
        <Feedback />
        <ContactUs />
        <div className='main__container__image' />
      </div>
    </main>
  )
}
