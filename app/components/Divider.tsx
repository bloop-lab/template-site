type DividerProps = React.ComponentPropsWithoutRef<"div"> & {
  factor?: number,
  thickness?: number
}

export function VDivider({factor = 1, thickness = 0.1, style = {}, ...props}:DividerProps) {
  return <div className="Divider" {...props} style={{
    ...style,
    height: factor + "rem",
    width: thickness + "rem"
  }}/>
}
export function HDivider({factor = 1, thickness = 0.1, style = {}, ...props}:DividerProps) {
  return <div className="Divider" {...props} style={{
    ...style,
    height: thickness + "rem",
    width: factor + "rem"
  }}/>
}
