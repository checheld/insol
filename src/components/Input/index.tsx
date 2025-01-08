'use client'

import { ChangeEvent, FC } from 'react'
import Icons from '@/common/icons'
import './styles.sass'

interface IProps {
  placeholder: string
  value: string
  setValue: (arg: string) => void
  maxLength: number
  error?: string
}

const Input: FC<IProps> = ({ placeholder, value, setValue, maxLength, error }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }
  return (
    <div className={`input ${error && 'input__error'}`}>
      <input
        type='text'
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={handleChange}
      />
      {error && (
        <>
          <label>{error}</label>
          <Icons.Error />
        </>
      )}
    </div>
  )
}

export default Input
