import './styles.sass'

export default function MainCircles() {

  return (
    <div className='main-circles'>
      <div className='main-circles__customers'>
        <div className='main-circles__customers__number'>
          <div
            className='
              talk-numbers__circles__big-number 
              changed-numbers
            '
            data-end='30'
            data-speed='67'
          >
            0
          </div>
          <span>+</span>
        </div>
        <div className='talk-numbers__circles__description'>
          satisfied<br />
          customers
        </div>
      </div>
      <div className='main-circles__projects'>
        <div className='main-circles__projects__number'>
          <div
            className='
              talk-numbers__circles__big-number 
              changed-numbers
            '
            data-end='100'
            data-speed='20'
          >
            0
          </div>
          <span>+</span>
        </div>
        <div className='talk-numbers__circles__description'>
          projects<br />
          per team
        </div>
      </div>
      <div className='main-circles__countries'>
        <div
          className='
            main-circles__countries__number 
            talk-numbers__circles__small-number 
            changed-numbers
          '
          data-end='14'
          data-speed='143'
        >
          0
        </div>
        <div className='talk-numbers__circles__description'>
          countries
        </div>
      </div>
      <div className='main-circles__small-circe' />
    </div>
  );
}