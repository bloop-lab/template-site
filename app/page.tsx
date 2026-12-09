"use client";

import { useState } from "react";
import TextField from "./components/TextField";

export default function Home() {
  const [text, setText] = useState("")

  return (
    <div>
      <p>TextField: {text}</p>
      <TextField onInput={setText}></TextField>
    </div>
  );
}
