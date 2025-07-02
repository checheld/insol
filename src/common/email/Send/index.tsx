'use server'

import { NextResponse } from 'next/server'
import { Attachment, Resend } from 'resend'
import { EmailTemplate } from '../Template'

const resend = new Resend('re_S7oP6ipD_umv5MA1GrUGPyC5ZY4BTB48o')

export default async function sendEmail(
  name: string,
  email: string,
  aboutProject: string,
  budget: string,
  files: Attachment[]
) {
  try {
    const { data } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['chechel.d.s@gmail.com'],
      subject: 'Contact us form',
      react: EmailTemplate({ name, email, aboutProject, budget }),
      // attachments: files.map((file: Attachment) => ({
      //   filename: file.filename,
      //   content: file.content
      // }))
      attachments: files
    })

    return NextResponse.json(data).status
  } catch (error) {
    return NextResponse.json(error).status
  }
}
