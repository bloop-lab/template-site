"use client"
import { useState } from "react";
import { HBox } from "../components/Box";
import Card from "../components/Card";
import { ScrollSelectorField } from "../components/fields/ScrollSelectorField";
import TextField from "../components/fields/TextField";
import { products } from "../ExampleValues";

export default function Shop() {
  const [search, setSearch] = useState("")

  //filters
  //tags
  const tagsWithDupes = products.map(p => p.tags).flat()
  const tags = ["none", ...tagsWithDupes.filter((t, i) => tagsWithDupes.indexOf(t) === i)]

  //products
  const filteredProducts = search == "" ? products : products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  const sortedProducts = filteredProducts.sort((a,b)=> a.name.toLocaleLowerCase().localeCompare(b.name.toLocaleLowerCase()))

  return <>
    <p>Text: { search}</p>
    <HBox className="filter-options" spacing={3}>
      <TextField label="Search" width={30} value={search} onInput={setSearch} />
      <HBox spacing={1}>
        <label>Tag:</label>
        <ScrollSelectorField options={tags} defaultValue="none"/>
      </HBox>
    </HBox>
    <div id="product-list" style={{
      display: "flex",
      gap: "3rem",
      justifyContent: "space-around"
    }}>
      {sortedProducts.map((p, i) => <Card href={`/Products/${i}`} key={i} name={p.name} description={p.shortDescription} image={p.imgPath} price={p.price} tags={p.tags} />)}
    </div>
  </>
}
