interface CheckboxProps{
  disabled?: boolean
  size?: number
}

export default function Checkbox(props:CheckboxProps){
  const {
    disabled,
    size
  } = props

  const moddedSize = size ?? 1

  return <div
    style={{
      width: moddedSize + "rem",
      height: moddedSize + "rem"
    }}
  >

  </div>
}
