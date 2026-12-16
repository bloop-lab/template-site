"use client";

import { useState } from "react";
import TextField from "./components/fields/TextField";
import Button from "./components/Button";
import Checkbox from "./components/Checkbox";
import RichTextField from "./components/fields/RichTextField";
import NumberScrollSelectorField from "./components/fields/NumberScrollSelectorField";
import { ScrollSelectorField } from "./components/fields/ScrollSelectorField";
import MonthField from "./components/fields/MonthField";
import DayField from "./components/fields/DayField";
import YearField from "./components/fields/YearField";

export default function Home() {
  const [text, setText] = useState("")
  const [check, setCheck] = useState(false)
  const [numScroll, setNumScroll] = useState(0)
  const [stringScroll, setStringScroll] = useState("Apple")

  return (
    <div>
      <h1 style={{textAlign:"center"}}>Component template by Nola</h1>
      <div style={{
        display: "flex",
      }}>
        <div style={{
          margin:"0rem 2rem"
        }}>
          <p>sl TextField: {text}</p>
          <TextField onInput={setText} label="TextField" width={20} />
          <TextField label="Password Field" width={20} type="password" />
          <TextField label="Disabled Field" width={20} disabled />
          <TextField multiline label="multiline TextField" width={20} />
          <RichTextField multiline label="RichTextField" width={20} />
          <Button label="Small Button" width={20} />
          <Button label="Disabled Button" width={20} disabled />
          <Button label="Blended Button" width={20} blendMode="no-bg" />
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
        </div>
        <div>
          <Button label="Confirm" width={20} mode="Green" />
          <Button label="Cancel" width={20} mode="Red" />
          <Button label="Exit" width={20} mode="Yellow" />
          <Button label="Edit" width={20} mode="Blue" />
          <Button label="Purple button" width={20} mode="Purple" />
          <Button label="Orange button" width={20} mode="Orange" />
          <Button label="Aqua button" width={20} mode="Aqua" />
          <p>Checkbox state: { check ? "Checked" : "Unchecked"}</p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridRowGap: "0.5rem"
            }}
          >
            <style>{`
              label{
                grid-column: 1
              }
              .CheckBox{
                grix-column: 2
              }
              `}</style>
            <label>Checkbox : </label> <Checkbox checked={check} onClick={setCheck} size={1} />
            <label>Checked : </label> <Checkbox checked size={1} />
            <label>Cross : </label> <Checkbox checked size={1} type="cross" />
            <label>Dot : </label> <Checkbox checked size={1} type="dot" />
            <label>Disabled : </label> <Checkbox checked size={1} disabled/>
          </div>
          <br />
          <label htmlFor="">Number value: {numScroll} | String value: { stringScroll }</label>
          <br /> <br />
          <NumberScrollSelectorField defaultValue={numScroll} onChange={setNumScroll} />
          <ScrollSelectorField options={[
            "Apple",
            "Pear",
            "Banana",
            "Peach"
          ]} onChange={setStringScroll} defaultValue={stringScroll} />
          <MonthField />
          <DayField />
          <YearField />
        </div>
        <div style={{
          margin:"0rem 2rem"
        }}>
          <h1>Some Article Title</h1>
          <h2>Some Chapter Header</h2>
          <h3>Some subtitle</h3>
          <p>Some article text askldhljyawdhalkwhd ljawh ldahld jkhawlk dwh <br/>ljwah dlhwjhad lwhwhlja hwljdaw</p>
        </div>
      </div>
    </div>
  );
}
