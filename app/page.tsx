"use client";

import { useState } from "react";
import TextField from "./components/TextField";
import Button from "./components/Button";
import Checkbox from "./components/Checkbox";

export default function Home() {
  const [text, setText] = useState("")

  return (
    <div>
      <div style={{
        display: "flex",
      }}>
        <div style={{
          margin:"0rem 2rem"
        }}>
          <p>sl TextField: {text}</p>
          <TextField onInput={setText} label="TextField" width={20} />
          <TextField label="Password Field" width={20} mode="Password" />
          <TextField label="Disabled Field" width={20} disabled />
          <TextField multiline label="multiline TextField" width={20} />
          <Button label="Small Button" width={20} />
          <Button label="Disabled Button" width={20} disabled/>
          <Button label="FAT BUTTON" fat width={15} />
          <div style={{
            display:"flex"
          }}>
            <ol>
              <li>ol1</li>
              <li>ol2</li>
              <li>ol3</li>
            </ol>
            <ul>
              <li>ul1</li>
              <li>ul2</li>
              <li>ul3</li>
            </ul>
          </div>
          <h1>Some Article Title</h1>
          <h2>Some Chapter Header</h2>
          <h3>Some subtitle</h3>
          <p>Some article text askldhljyawdhalkwhd ljawh ldahld jkhawlk dwh <br/>ljwah dlhwjhad lwhwhlja hwljdaw</p>
        </div>
        <div>
          <Button label="Confirm" width={20} mode="Green" />
          <Button label="Cancel" width={20} mode="Red" />
          <Button label="Exit" width={20} mode="Yellow" />
          <Button label="Edit" width={20} mode="Blue" />
          <Button label="Purple button" width={20} mode="Purple" />
          <Button label="Orange button" width={20} mode="Orange" />
          <Button label="Aqua button" width={20} mode="Aqua" />
          <Checkbox />
        </div>
      </div>
    </div>
  );
}
