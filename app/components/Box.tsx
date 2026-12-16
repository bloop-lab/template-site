type BoxProps = React.ComponentPropsWithoutRef<"div"> & {
  position?: "space-around" | "space-between" | "space-evenly" | "center" | "flex-start" | "flex-end"
  spacing?: number
}

export function VBox({
  style = {},
  position = "flex-start",
  spacing = 0,
  ...props
}:BoxProps) {
  return <div className=".VBox"
    style={{
      ...style,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: position,
      gap:spacing+"rem"
    }}
    {...props}
  />
}

export function HBox({
  style = {},
  position = "flex-start",
  spacing = 0,
  ...props
}:BoxProps) {
  return <div className=".HBox"
    style={{
      ...style,
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: position,
      gap:spacing+"rem"
    }}
    {...props}
  />
}
