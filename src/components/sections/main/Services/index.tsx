import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

const elements = [
  {
    icon: <Icons.Serv1 />,
    name: 'Project audit (existing or planned)',
    text: 'We conduct an analysis of an existing or planned IT product to assess its alignment with the customer’s business processes, security, and potential for upgrades.The audit results will be a presentation with our recommendations, market trends, and our vision.'
  },
  {
    icon: <Icons.Serv2 />,
    name: 'Technical Specification (TS)',
    text: 'We conduct an analysis of an existing or planned IT product to assess its alignment with the customer’s business processes, security, and potential for upgrades.The audit results will be a presentation with our recommendations, market trends, and our vision.'
  },
  {
    icon: <Icons.Serv3 />,
    name: 'Short-term development',
    text: 'We conduct an analysis of an existing or planned IT product to assess its alignment with the customer’s business processes, security, and potential for upgrades.The audit results will be a presentation with our recommendations, market trends, and our vision.'
  },
  {
    icon: <Icons.Serv4 />,
    name: 'Long-term development',
    text: 'We conduct an analysis of an existing or planned IT product to assess its alignment with the customer’s business processes, security, and potential for upgrades.The audit results will be a presentation with our recommendations, market trends, and our vision.'
  }
]

export default function Services() {
  return (
    <section className='services'>
      <h2>services</h2>
      <div className='services__list'>
        {elements.map((el, i) => (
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
