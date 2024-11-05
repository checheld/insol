import Icons from "@/common/icons";
import './styles.sass'

interface IProps {
  name: string
  color: string
  isIcon?: boolean
  onChange: () => void
}

export default function Button(
  { name, color, isIcon, onChange }: IProps
) {
  return (
    <button
      onClick={onChange}
      className={`button ${color}`}
    >
      {name}
      {isIcon && <Icons.Arrow />}
    </button>
  );
}