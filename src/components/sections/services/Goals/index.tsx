import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
// import './media.sass'

export default function Goals() {
  return (
    <section className='goals'>
      <div className='goals__wrapper'>
        <div>
          <p>
            Our goal is to create unique and innovative solutions tailored to your needs and goals.
            Trust us with your project, and we will transform your idea into a successful&nbsp;
            <b>web application.</b>
          </p>
          <p>
            <b>Web applications</b> play a vital role as a modern tool&nbsp;
            <b>for business development.</b> It is our responsibility as a development team to
            translate the business objectives into functional web applications, utilizing a variety
            of tools, approaches, and techniques.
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
