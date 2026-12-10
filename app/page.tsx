"use client";

import { useState } from "react";
import TextField from "./components/TextField";

export default function Home() {
  const [text, setText] = useState("")

  return (
    <div>
      <p>sl TextField: {text}</p>
      <TextField onInput={setText} label="single-line TextField"></TextField>
      <br />
      <TextField multiline label="multiline TextField" width={20} height={20}></TextField>
    </div>
  );
}
