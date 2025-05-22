import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function Goals() {
  return (
    <section className='goals'>
      <div className='goals__wrapper'>
        <div>
          <p>
            We specialize in creating innovative solutions tailored to your unique needs and goals.
            Trust us with your project, and we’ll transform your idea into a powerful&nbsp;
            <b>web application.</b>
          </p>
          <p>
            <b>Web applications</b> are essential tools for modern business growth. Our mission is
            to translate your business objectives into functional digital solutions using the latest
            tools, methodologies, and technologies.
          </p>
        </div>
        <ul>
          {data.ourWork.map((element, index) => (
            <li key={index}>
              <Icons.Check />
              <span>{element}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
