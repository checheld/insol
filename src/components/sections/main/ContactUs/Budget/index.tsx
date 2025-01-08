import { FC } from 'react'
import './styles.sass'

const elements = ['2 - 10k', '10 - 20k', '20 - 50k', '50 - 100k', '250k+']

interface IProps {
  value: string
  setValue: (arg: string) => void
}

const BudgetSelect: FC<IProps> = ({ value, setValue }) => {
  return (
    <div className='budget'>
      <h6>Your budget:</h6>
      <div className='budget__list'>
        {elements.map((el, i) => (
          <div
            className={`
              budget__element 
              ${el === value && 'active'}
            `}
            onClick={() => setValue(el)}
            key={i}
          >
            {el}
          </div>
        ))}
      </div>
    </div>
  )
}

export default BudgetSelect
