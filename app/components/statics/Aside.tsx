"use client"
import { useAppContext } from "@/app/AppContext";

export default function Aside() {
  const { showSideBar, setShowSideBar } = useAppContext()
  return (<div id="Aside" className={showSideBar ? "show" : ""}>

  </div>)
}
