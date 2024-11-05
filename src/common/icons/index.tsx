
interface IIcon {
  classes?: string
}

const Arrow = ({ classes }: IIcon) => (
  <svg
    className={classes}
    width='26'
    height='8'
    viewBox='0 0 26 8'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M25.3536 4.35355C25.5488 4.15829 25.5488 3.84171 25.3536 3.64645L22.1716 0.464467C21.9763 0.269205 21.6597 0.269205 21.4645 0.464467C21.2692 0.65973 21.2692 0.976312 21.4645 1.17157L24.2929 4L21.4645 6.82843C21.2692 7.02369 21.2692 7.34027 21.4645 7.53554C21.6597 7.7308 21.9763 7.7308 22.1716 7.53554L25.3536 4.35355ZM-2.97237e-08 4.5L25 4.5L25 3.5L2.97237e-08 3.5L-2.97237e-08 4.5Z'
      fill='white'
    />
  </svg>
)

const Download = ({ classes }: IIcon) => (
  <svg
    className={classes}
    width='18'
    height='18'
    viewBox='0 0 18 18'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M15.75 11.25V14.25C15.75 14.6478 15.592 15.0294 15.3107 15.3107C15.0294 15.592 14.6478 15.75 14.25 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V11.25'
      stroke='white'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M5.25 7.5L9 11.25L12.75 7.5'
      stroke='white'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M9 11.25V2.25'
      stroke='white'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>

)

const Icons = {
  Arrow,
  Download
}

export default Icons