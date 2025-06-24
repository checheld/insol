'use client'

import { useEffect } from 'react'
import { openingAnimation } from '@/common/utils/openingAnimation'
import data from '@/common/data'

export default function MobileSteps() {
  useEffect(() => {
    const details = document.getElementById('steps')
    details!.addEventListener('click', e => openingAnimation(details!, e, 0))
  }, [])

  return (
    <details id='steps'>
      <summary>
        <h5>The Next Steps</h5>
      </summary>
      <div>
        {data.steps.map((el, i) => (
          <div className='contactUs__steps__step' key={i}>
            <span>{i + 1}</span>
            {i !== 4 && <hr />}
            {i === 3 ? <b>{el}</b> : <p>{el}</p>}
          </div>
        ))}
      </div>
    </details>
  )
}
