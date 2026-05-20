'use server'

import { NextResponse } from 'next/server'
import { EmailTemplate } from '../Template'
import Mailjet from 'node-mailjet'
import { Attachment } from '@/common/interfaces'

export default async function sendEmail(
  name: string,
  email: string,
  aboutProject: string,
  budget: string,
  files: Attachment[]
) {
  const apiKey = 'a1a8258b1aad987b37ec38c48d4d0040'
  const secretKey = 'de737bec8af512bfaafec729dc297da4'
  const mailjet = Mailjet.apiConnect(apiKey, secretKey)

  try {
    const req = await mailjet.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: {
            Email: 'p.nikitenko2016@gmail.com',
            Name: 'Your Name'
          },
          To: [
            {
              Email: 'chechel.d.s@gmail.com',
              Name: 'Recipient Name'
            }
          ],
          Subject: 'test',
          TextPart: 'test sending email',
          Attachments: files
        }
      ]
    })
    console.log('🚀 NextResponse.json(req)', req)
    console.log('🚀 NextResponse.json(req)', NextResponse.json(req).status)
    return NextResponse.json(req).status

    // const { data, error } = await resend.emails.send({
    //   from: 'Acme <onboarding@resend.dev>',
    //   to: ['kosenko.victoriya@gmail.com'],
    //   subject: 'Contact us form',
    //   react: EmailTemplate({ name, email, aboutProject, budget })
    //   // attachments: files
    // })

    // if (error) {
    //   return NextResponse.json(error).status
    // }

    // return NextResponse.json(data).status
  } catch (error) {
    return NextResponse.json(error).status
  }
}
