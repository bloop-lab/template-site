"use client"
import { CartItem, useCart, useCartDispatch } from "@/app/Shop/CartContext";
import { HBox, Spacer, VBox } from "../Box";
import Button from "../Button";

function Item({ item }: { item: CartItem }) {
  const dispatch = useCartDispatch()
  return <HBox className="CartItem" spacing={1} align="flex-start">
    <div className="product-image CartImage" style={{backgroundImage:`URL("/${item.product.imgPath}"), URL("${item.product.imgPath}")`}} />
    <VBox className="CartItemDesc" align="flex-start">
      <h2 style={{ margin: 0 }}>{item.product.name} ({Math.floor(item.count * item.product.price*100)/100}$)</h2>
      <p className="subtext">{item.count} x { item.product.price} $</p>
      <p>{item.product.description.slice(0, 100)}{item.product.description.length >= 100 ? "..." : ""}</p>
      <p>Quantity: { item.count}</p>
    </VBox>
    <HBox spacing={1}>
      <VBox spacing={0.3}>
        <Button nerdFontClass="nf-cod-add_small" style={{ margin:0 }} onClick={()=>{dispatch({type:"Add", item:item.product})}} />
        <Button nerdFontClass="nf-fa-minus" style={{margin:0}} onClick={()=>{dispatch({type:"Remove", item:item.product})}} />
      </VBox>
      <Button nerdFontClass="nf-fa-remove" mode="Red" onClick={()=>{dispatch({type:"Delete", item:item.product})}} />
    </HBox>
  </HBox>
}

export default function Cart() {
  const cart = useCart()
  const dispatch = useCartDispatch()
  return <div className={`${cart.showCart ? "" : "hidden"}`} style={{
    position: "fixed",
    width: "100vw",
    height: "100vh",
    display: "grid",
    placeItems: "center",
  }}>
    <div style={{gridArea:"1 / 1"}} className="dark-bg" onClick={() => { console.log("closing cart:", cart.showCart); dispatch({ type: "Hide Cart" }) }} />
      <VBox className="Cart Panel fg" style={{gridArea:"1 / 1"}}>
        <h2>Your cart</h2>
      <VBox className="CartItems" align="center" justify="flex-start" spacing={1}>
          {cart.items.map(i => <Item key={i.product.id} item={i} />)}
          {cart.items.length === 0 ? <h3 style={{placeSelf:"center"}}>You have nothing in your cart.</h3> : <></>}
        </VBox>
      </VBox>
  </div>
}
