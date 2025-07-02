'use client'

import { useState } from 'react'
import { Attachment } from 'resend'
import Input from '@/components/Input'
import BudgetSelect from './Budget'
import MobileSteps from '../../Services/MobileSteps'
// import FilesInput from '@/components/FilesInput'
import EmailStatusModal from './EmailStatusModal'
import PrivacyCheckbox from './Privacy'
import { validateEmail, validateField } from '@/common/utils/validation'
import sendEmail from '@/common/email/Send'
import data from '@/common/data'
import Icons from '@/common/icons'

interface IErrors {
  name?: string
  email?: string
  aboutProject?: string
  isChecked?: boolean
}

export default function ContactUsForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [aboutProject, setAboutProject] = useState('')
  const [budget, setBudget] = useState('2 - 10k')
  const [isChecked, setIsChecked] = useState(false)
  // const [files, setFiles] = useState<Attachment[]>([])
  const [errors, setErrors] = useState<IErrors>({})
  const [status, setStatus] = useState<number | null>(null)
  const container = document.getElementById('contact-us')

  const handleValidate = (): boolean => {
    const nameError = validateField(name)
    const emailError = validateEmail(email)
    const aboutProjectError = validateField(aboutProject)

    setErrors({
      name: nameError,
      email: emailError,
      aboutProject: aboutProjectError
    })
    return [nameError, emailError, aboutProjectError].every(el => !el.length)
  }

  const handleSubmit = async () => {
    if (handleValidate()) {
      if (isChecked) {
        // const status = await sendEmail(name, email, aboutProject, budget, files)
        const status = await sendEmail(name, email, aboutProject, budget)
        setName('')
        setEmail('')
        setAboutProject('')
        setBudget('2 - 10k')
        setIsChecked(false)
        // setFiles([])
        setErrors({})
        setStatus(status)
        setTimeout(() => setStatus(null), 6000)
      } else setErrors({ isChecked: true })
    } else container!.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <div className='contactUs__container'>
        <div className='contactUs__form'>
          <p>
            Fill in the form below, or contact us directly —&nbsp;
            <a
              href='mailto:hello@insolgroup.dev?subject=request for cooperation'
              className='contactUs__form__email'
            >
              hello@insolgroup.dev
            </a>
            <br />
            and we will get back to you as soon as possible.
          </p>
          <Input
            value={name}
            setValue={setName}
            placeholder='Name *'
            maxLength={50}
            error={errors.name}
          />
          <Input
            value={email}
            setValue={setEmail}
            placeholder='Email *'
            maxLength={50}
            error={errors.email}
          />
          <Input
            value={aboutProject}
            setValue={setAboutProject}
            placeholder='About your project *'
            maxLength={300}
            error={errors.aboutProject}
          />
          {/* hidden because files larger than a 1mb are not sent */}
          {/* <FilesInput isCleared={!files.length} onFilesSelected={setFiles} /> */}
          <BudgetSelect value={budget} setValue={setBudget} />
          <PrivacyCheckbox
            checked={isChecked}
            setIsChecked={setIsChecked}
            isError={errors.isChecked}
          />
          <MobileSteps />
          <div className='contactUs__form__button'>
            <button className='button terracotta' onClick={handleSubmit}>
              <span>contact us</span>
              <Icons.Arrow />
            </button>
          </div>
        </div>
        <div className='contactUs__steps'>
          <h5>The Next Steps</h5>
          {data.steps.map((el, i) => (
            <div className='contactUs__steps__step' key={i}>
              <span>{i + 1}</span>
              {i !== 4 && <hr />}
              {i === 3 ? <b>{el}</b> : <p>{el}</p>}
            </div>
          ))}
        </div>
      </div>
      <EmailStatusModal status={status} />
    </>
  )
}
