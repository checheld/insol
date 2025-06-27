import Link from 'next/link'
import data from '@/common/data'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <div className='footer'>
      <div className='footer__container'>
        <div className='footer__mainInfo'>
          <div className='footer__image' />
          <div className='footer__links'>
            <p>
              Create exceptional digital experiences that make &nbsp;
              <br />
              the world a better place.
            </p>
            <hr />
            <div className='footer__links__wrapper'>
              <div className='footer__links__navigation'>
                <h5>Navigation</h5>
                <ul>
                  <li>
                    <Link href='/'>Home</Link>
                  </li>
                  {/* <li>
                    <Link href='/about'>About Us</Link>
                  </li> */}
                  <li>
                    <Link href='/services'>Services</Link>
                  </li>
                  <li>
                    <Link href='/cases'>Our Cases</Link>
                  </li>
                  <li>
                    <Link href='#contact-us'>Contacts</Link>
                  </li>
                </ul>
              </div>
              <div className='footer__links__contacts'>
                <h5>Contact</h5>
                <div>
                  <Icons.Email />
                  <a href='mailto:hello@insolgroup.dev?subject=request for cooperation'>
                    hello@insolgroup.dev
                  </a>
                </div>
              </div>
              <div className='footer__links__contacts'>
                <h5>Address</h5>
                <div>
                  <Icons.Location />
                  <a
                    href='https://www.google.com/maps/place/59+Komitas+Ave,+Yerevan+0014,+%D0%90%D1%80%D0%BC%D0%B5%D0%BD%D0%B8%D1%8F/@40.2066542,44.5217128,17z/data=!3m1!4b1!4m6!3m5!1s0x406abd347d7b3149:0xa6e1adc76b1bcc69!8m2!3d40.2066542!4d44.5217128!16s%2Fg%2F11bw3z61pl?entry=ttu&g_ep=EgoyMDI1MDEwNi4xIKXMDSoASAFQAw%3D%3D'
                    target='_blank'
                  >
                    Armenia, Yerevan, 59 Komitas ave
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className='footer__secInfo'>
          <span>{`© ${year} InSol Group. All rights reserved.`}</span>
          <div className='footer__secInfo__links'>
            <a href='/privacy' target='_blank'>
              Privacy Policy
            </a>
            <a href='/cookies' target='_blank'>
              Cookies Policy
            </a>
            <a href='/terms' target='_blank'>
              Terms of Use
            </a>
          </div>
          <div className='footer__secInfo__socialMedia'>
            {data.socialMedia.map((el, i) => (
              <a href={el.link} target='_blank' key={i}>
                <div>{el.icon}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
