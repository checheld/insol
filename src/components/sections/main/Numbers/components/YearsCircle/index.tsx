import './styles.sass'

export default function YearsCircles() {

  return (
    <div className='years-circle'>
      <p>
        Our founder is the<br />
        <span>playing coach</span><br />
        He has
      </p>
      <div className='years-circle__container'>
        <div className='talk-numbers__small-number years-circle__number'>
          14
        </div>
        <div className='talk-numbers__description'>
          years<br />
          of experience<br />
          in the IT area
        </div>
      </div>
    </div>
  );
}