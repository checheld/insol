'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Button from '@/components/Button';
import Icons from '@/common/icons';
import './styles.sass';

export default function Introducing() {

  const { push } = useRouter();

  return (
    <section className='introducing'>
      <div className='introducing__title'>
        <div>we make</div>
        <p>
          digital<br />
          products<br />
          <span>and</span> services
        </p>
        <hr />
      </div>
      <div className='introducing__container'>
        <div className='introducing__container__image'>
          <Image
            src='/images/team.png'
            alt='team'
            width={524}
            height={328}
          />
          <div className='introducing__container__image__badge'>
            <div>14</div>
            <p>years of digital experience</p>
          </div>
        </div>
        <div className='introducing__container__info'>
          <h2>who we are</h2>
          <p>
            InSol Group, ISG - outsourcing company providing custom development services. InSol Group, ISG - outsourcing company providing custom development services.
          </p>
          <Button
            name='more about us'
            color='terracotta'
            isIcon
            onChange={() => push('/about')}
          />
          <div className='introducing__container__info__download'>
            <Icons.Download />
            <span>download our presentation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
