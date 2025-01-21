'use client'

import { useState } from 'react'
import Input from '@/components/Input'
import BudgetSelect from './Budget'
import FilesInput from '@/components/FilesInput'
import { validateEmail, validateField } from '@/common/validation'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

const steps = [
  'We’ll review your requiry.',
  'If additional information is needed, we’ll reach out via email.',
  'Once we have enough details, we’ll schedule an introductory call.',
  'After filling you will receive a bonus from us!',
  'We will contact you as soon as possible to schedule a call.'
]

interface IErrors {
  name?: string
  email?: string
  aboutProject?: string
}

export default function ContactUs() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [aboutProject, setAboutProject] = useState('')
  const [budget, setBudget] = useState('2 - 10k')
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<IErrors>({})

  const handleValidate = (): boolean => {
    const nameError = validateField(name)
    const emailError = validateEmail(email)
    const aboutProjectError = validateField(aboutProject)

    setErrors({
      name: nameError,
      email: emailError,
      aboutProject: aboutProjectError
    })
    return [name, email, aboutProject].every(el => !el)
  }

  const handleSubmit = () => {
    if (handleValidate()) {
      console.log('success')
    }
  }
  return (
    <section className='contactUs' id='contact-us'>
      <div className='contactUs__wrapper'>
        <h2>Contact Us</h2>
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
            <FilesInput onFilesSelected={setFiles} />
            <BudgetSelect value={budget} setValue={setBudget} />
            <span className='contactUs__form__privacy'>
              We care about your&nbsp;
              <a href='' target='_blank'>
                privacy
              </a>
              &nbsp;and automatically agree to the following&nbsp;
              <a href='' target='_blank'>
                NDA
              </a>
              .
            </span>
            <details>
              <summary>
                <h5>The Next Steps</h5>
              </summary>
              <div>
                {steps.map((el, i) => (
                  <div className='contactUs__steps__step' key={i}>
                    <span>{i + 1}</span>
                    {i !== 4 && <hr />}
                    {i === 3 ? <b>{el}</b> : <p>{el}</p>}
                  </div>
                ))}
              </div>
            </details>
            <div className='contactUs__form__button'>
              <button className='button terracotta' onClick={handleSubmit}>
                <span>contact us</span>
                <Icons.Arrow />
              </button>
            </div>
          </div>
          <div className='contactUs__steps'>
            <h5>The Next Steps</h5>
            {steps.map((el, i) => (
              <div className='contactUs__steps__step' key={i}>
                <span>{i + 1}</span>
                {i !== 4 && <hr />}
                {i === 3 ? <b>{el}</b> : <p>{el}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
