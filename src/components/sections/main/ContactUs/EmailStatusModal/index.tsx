import { FC } from 'react'
import './styles.sass'

interface IProps {
  status: number | null
}

const EmailStatusModal: FC<IProps> = ({ status }) => {
  return status ? (
    <div className='status-modal'>
      <h5>{status === 200 ? 'Email sent successfully' : 'Something went wrong'}</h5>
    </div>
  ) : null
}

export default EmailStatusModal
