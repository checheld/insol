'use client'

import { FC, useEffect } from 'react'
import './styles.sass'

interface IProps {
  setIsChecked: (arg: boolean) => void
  isError?: boolean
}

const PrivacyCheckbox: FC<IProps> = ({ setIsChecked, isError }) => {
  useEffect(() => {
    const privacy = document.getElementById('privacy') as HTMLInputElement
    const handleChange = () => setIsChecked(privacy.checked)
    privacy.addEventListener('change', handleChange)

    return () => privacy.removeEventListener('change', handleChange)
  }, [])

  return (
    <div className='privacy'>
      <input type='checkbox' id='privacy' name='privacy' />
      <label htmlFor='privacy' className={`privacy__label ${isError && 'error'}`}>
        I agree to the&nbsp;
        <a href='/privacy' target='_blank'>
          Privacy Policy
        </a>
        &nbsp;and consent to having my data processed for the purpose of this inquiry.
      </label>
    </div>
  )
}

export default PrivacyCheckbox
