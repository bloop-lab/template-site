"use client"

import Link from "next/link";
import { HBox, Spacer } from "../Box";
import Button from "../Button";
import { VDivider } from "../Divider";
import { useAppContext } from "@/app/AppContext";

export default function Header() {
  const { showSideBar, setShowSideBar } = useAppContext()
  return (
    <HBox id="Header">
      <HBox spacing={1}>
        <Link className="nf nf-md-circle_double" href="/" style={{textDecoration:"none"}} />
        <Button
          onClick={() => {
            setShowSideBar(!showSideBar)
          }}
          style={{
            margin: 0,
            padding: 0
          }}
          className={showSideBar ? "activated" : ""}
          nerdFontClass="nf-md-menu" blendMode="no-bg"/>
      </HBox>
      <Spacer/>
      <HBox id="header-options" spacing={1}>
        <Link href="/Shop" style={{textDecoration:"none"}}>Shop</Link>
        <VDivider />
        <Link href="/About" style={{textDecoration:"none"}}>About</Link>
        <VDivider />
        <Link href="/Contact" style={{textDecoration:"none"}}>Contact Us</Link>
      </HBox>
    </HBox>
  )
}
