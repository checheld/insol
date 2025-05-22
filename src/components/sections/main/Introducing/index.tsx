import Link from 'next/link'
import Image from 'next/image'
import Download from '@/components/Download'
import Icons from '@/common/icons'
import './styles.sass'
import './media.sass'

export default function Introducing() {
  return (
    <div className='grain'>
      <section className='introducing'>
        <div className='introducing__title'>
          <div>we make</div>
          <p>
            digital
            <br />
            products
            <br />
            <span>and</span> services
          </p>
          <hr />
        </div>
        <div className='introducing__container'>
          <div className='introducing__container__image'>
            <Image src='/images/team.png' alt='team' width={524} height={328} />
            <div className='introducing__container__image__badge'>
              <div>14</div>
              <p>years of digital experience</p>
            </div>
          </div>
          <div className='introducing__container__info'>
            <h2>who we are</h2>
            <p>
              InSol Group, ISG - outsourcing company providing custom development services. InSol
              Group, ISG - outsourcing company providing custom development services.
            </p>
            {/* <div className='introducing__container__info__links'>
              <Link href='/about'>
              <button className='button terracotta'>
                <span>more about us</span>
                <Icons.Arrow />
              </button>
              </Link>
              <Download />
            </div> */}
          </div>
        </div>
      </section>
      <Image
        src='/images/grain_texture.png'
        className='grain__texture'
        alt='grain'
        width={0}
        height={0}
      />
    </div>
  )
}
