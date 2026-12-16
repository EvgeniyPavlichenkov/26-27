import { useContext } from "react"
import { ValueContext } from "../../../context/ValueContext"

export const FlagComponent = ({}) => {

  const {value, setValue} = useContext(ValueContext);

  const onClick = () => {
    setValue(value + 1);
  }

  return <div onClick={onClick}>{value}</div>
}