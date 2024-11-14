import './styles.sass'

export default function ProjectsCircle() {

  return (
    <div className='projects-circle'>
      <div className='projects-circle__number'>
        <div
          className='talk-numbers__small-number changed-numbers'
          data-end='50'
          data-speed='40'
        >
          0
        </div>
        <span>+</span>
      </div>
      <div className='talk-numbers__description'>
        projects<br />
        per founder
      </div>
    </div>
  );
}