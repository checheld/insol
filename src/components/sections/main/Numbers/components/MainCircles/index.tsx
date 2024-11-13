import './styles.sass'

export default function MainCircles() {

  return (
    <div className='main-circles'>
      <div className='main-circles__customers'>
        <div className='talk-numbers__big-number main-circles__customers__number'>
          30<span>+</span>
        </div>
        <div className='talk-numbers__description'>
          satisfied<br />
          customers
        </div>
      </div>
      <div className='main-circles__projects'>
        <div className='talk-numbers__big-number main-circles__projects__number'>
          100<span>+</span>
        </div>
        <div className='talk-numbers__description'>
          projects<br />
          per team
        </div>
      </div>
      <div className='main-circles__countries'>
        <div className='talk-numbers__small-number main-circles__countries__number'>
          14
        </div>
        <div className='talk-numbers__description'>
          countries
        </div>
      </div>
      <div className='main-circles__small-circe' />
    </div>
  );
}