import './styles.sass'

export default function YearsCircles() {
  return (
    <div className='years-circle'>
      <p>
        Our founder is the
        <br />
        <span>playing coach</span>
        <br />
        He has
      </p>
      <div className='years-circle__container'>
        <div
          className='
            talk-numbers__circles__small-number 
            years-circle__number 
            changed-numbers
          '
          data-end='14'
          data-speed='143'
        >
          0
        </div>
      </div>
      <div className='talk-numbers__circles__description'>
        years
        <br />
        of experience
        <br />
        in the IT area
      </div>
    </div>
  )
}
