import data from '@/common/data'
import './styles.sass'
import './media.sass'

export default function Services() {
  return (
    <section className='services'>
      <h2>services</h2>
      <div className='services__list'>
        {data.services.map((el, i) => (
          <div className='services__list__element' key={i}>
            {el.icon}
            <details>
              <summary>
                <h3>{el.name}</h3>
              </summary>
              <p>{el.text}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  )
}
