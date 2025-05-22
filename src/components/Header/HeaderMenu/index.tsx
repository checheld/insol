import Link from 'next/link'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function HeaderMenu() {
  const handleClose = () => {
    const menu = document.getElementById('menu')
    const body = document.getElementsByTagName('body')[0]
    menu!.classList.add('close')
    body.style.overflow = 'auto'
    setTimeout(() => {
      menu!.classList.remove('expand', 'close')
    }, 900)
  }

  return (
    <div className='menu' id='menu'>
      <div className='menu__head'>
        <Link href='/'>
          <Icons.Logo />
        </Link>
        <div className='menu__head__close' onClick={handleClose}>
          <Icons.Close />
        </div>
      </div>
      <div className='menu__main'>
        <div className='menu__main__links'>
          <Link href='/' onClick={handleClose}>
            Home
          </Link>
          {/* <Link href='/about' onClick={handleClose}>
            About
          </Link> */}
          <Link href='/services' onClick={handleClose}>
            Services
          </Link>
          {/* <Link href='/cases' onClick={handleClose}>
            Cases
          </Link> */}
        </div>
        <Icons.FeedbackArrow />
        <div className='menu__main__button'>
          <Link href='#contact-us' onClick={handleClose}>
            <button className='button transparent' children='Hire InSol Group' />
          </Link>
        </div>
      </div>
    </div>
  )
}
