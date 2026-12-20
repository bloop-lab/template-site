"use client"

import Link from "next/link";
import { HBox } from "../Box";
import Button from "../Button";
import { VDivider } from "../Divider";
import { useAppContext } from "@/app/AppContext";

export default function Header() {
  const { showSideBar, setShowSideBar } = useAppContext()
  return (
    <HBox id="Header" justify="space-between">
      <HBox spacing={1}>
        <Link className="nf nf-md-circle_double" href="/" />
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
      <HBox id="header-options" spacing={1}>
        <Link href="/Shop">Shop</Link>
        <VDivider />
        <Link href="/About">About</Link>
        <VDivider />
        <Link href="/Contact">Contact Us</Link>
      </HBox>
    </HBox>
  )
}
