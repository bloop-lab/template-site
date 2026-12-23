"use client"

type BoxProps = React.ComponentPropsWithoutRef<"div"> & {
  justify?: "space-around" | "space-between" | "space-evenly" | "center" | "flex-start" | "flex-end"
  spacing?: number
  align?: "flex-start" | "flex-end" | "space-around" | "space-between" | "space-evenly" | "center" | "flex-start" | "flex-end"
}

export function VBox({
  style = {},
  justify = "flex-start",
  align = "center",
  spacing = 0,
  ...props
}:BoxProps) {
  return <div className="VBox"
    style={{
      ...style,
      display: "flex",
      flexDirection: "column",
      alignItems: align,
      justifyContent: justify,
      gap:spacing+"rem"
    }}
    {...props}
  />
}

export function HBox({
  style = {},
  justify = "flex-start",
  align = "center",
  spacing = 0,
  ...props
}:BoxProps) {
  return <div className="HBox"
    style={{
      ...style,
      display: "flex",
      flexDirection: "row",
      alignItems: align,
      justifyContent: justify,
      gap:spacing+"rem"
    }}
    {...props}
  />
}

export function Spacer({ style = {}, ...props}){
  return <div className="Spacer"
    style={{
      ...style,
      flexGrow: "1"
    }}
  />
}
