"use client"
import { useContext, useState } from "react";
import { HBox, Spacer } from "../components/Box";
import Card from "../components/Card";
import { ScrollSelectorField } from "../components/fields/ScrollSelectorField";
import TextField from "../components/fields/TextField";
import { products } from "../ExampleValues";
import Button from "../components/Button";
import CartProvider, { CartContext, CartDispatchContext, useCart, useCartDispatch } from "./CartContext";

export default function Shop() {
  const [search, setSearch] = useState("")
  const [tag, setTag] = useState("none")
  const [sort, setSort] = useState("A-Z")
  const dispatch = useCartDispatch()
  const cart = useCart()


  //filters
  //tags
  const tagsWithDupes = products.map(p => p.tags).flat()
  const tags = ["none", ...tagsWithDupes.filter((t, i) => tagsWithDupes.indexOf(t) === i)]

  //products
  let filteredProducts = products
  if (search !== "") filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  if (tag !== "none") filteredProducts = filteredProducts.filter(p => p.tags.includes(tag))
  let sortedProducts = filteredProducts
  if (sort.includes("Price")) sortedProducts = sortedProducts.sort((b, a) => sort === "Price >" ? a.price - b.price : b.price - a.price)
  if (sort === "A-Z") sortedProducts.sort((a, b) => a.name.toLocaleLowerCase().localeCompare(b.name.toLocaleLowerCase()))
  if (sort === "Z-A") sortedProducts.sort((a, b) => b.name.toLocaleLowerCase().localeCompare(a.name.toLocaleLowerCase()))
  return <>
    <HBox className="filter-options" spacing={3}>
      <TextField label="Search" width={30} value={search} onInput={setSearch} />
      <Spacer/>
      <HBox spacing={1}>
        <label>Tag:</label>
        <ScrollSelectorField options={tags} defaultValue={tag} onChange={setTag} />
        <label>Sort by:</label>
        <ScrollSelectorField options={["A-Z", "Z-A", "Price >", "Price <"]} defaultValue={sort} onChange={setSort} />
      </HBox>
      <Spacer />
      <div style={{
        display: "grid",
        justifyContent: "center",
        alignItems:"center"
      }}>
        <Button style={{gridArea:"1 / 1"}} nerdFontClass="nf-fa-shopping_cart" onClick={() => { dispatch({ type: "Toggle Cart" }) }} />
        {cart.items.reduce((sum, i) => sum + i.count, 0) > 0 && !cart.showCart ? <p className="cart-notification" style={{ gridArea: "1 / 1" }}>{cart.items.reduce((sum, i) => sum + i.count, 0)}</p>:""}
      </div>
    </HBox>
    <div id="product-list" style={{
      display: "flex",
      gap: "3rem",
      justifyContent: "space-around"
    }}>
      {sortedProducts.map((p, i) => <Card href={`/Shop/${p.id}`} key={i} product={p} />)}
    </div>
  </>
}
