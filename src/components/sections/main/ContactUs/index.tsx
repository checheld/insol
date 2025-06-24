'use client'

import type { Metadata } from 'next'
import { useState } from 'react'
import { Attachment } from 'resend'
import Input from '@/components/Input'
import BudgetSelect from './Budget'
import MobileSteps from '../Services/MobileSteps'
import FilesInput from '@/components/FilesInput'
import EmailStatusModal from './EmailStatusModal'
import { validateEmail, validateField } from '@/common/utils/validation'
import sendEmail from '@/common/email/Send'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export const metadata: Metadata = {
  title: 'Contact Us – [InSol Group]',
  description:
    'Get in touch for a consultation on your product development and receive a comprehensive business audit before initiating your project.',
  metadataBase: new URL('https://insolgroup.dev/#contact-us'),
  keywords: [
    'IT project consultation',
    'business audit services',
    'custom web application inquiry',
    'software development contact',
    'e-commerce platform consultation',
    'tourism and hospitality IT solutions contact',
    'healthcare application development inquiry',
    'education technology development contact',
    'logistics and transport software consultation',
    'manufacturing industry IT solutions inquiry',
    'startup IT development contact',
    'booking system development consultation'
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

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
  const [files, setFiles] = useState<Attachment[]>([])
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
    return [name, email, aboutProject].every(el => !!el)
  }

  const handleSubmit = async () => {
    if (handleValidate()) {
      const status = await sendEmail(name, email, aboutProject, budget, files)
      setName('')
      setEmail('')
      setAboutProject('')
      setBudget('2 - 10k')
      setFiles([])
      setErrors({})
      setStatus(status)
      setTimeout(() => setStatus(null), 6000)
    } else container!.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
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
        </div>
      </section>
      <EmailStatusModal status={status} />
    </>
  )
}
