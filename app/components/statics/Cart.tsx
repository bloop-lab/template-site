"use client"
import { CartItem, useCart, useCartDispatch } from "@/app/Shop/CartContext";
import { HBox, VBox } from "../Box";
import Button from "../Button";

function Item({ item }: { item: CartItem }) {
  const dispatch = useCartDispatch()
  return <HBox className="CartItem" spacing={1}>
    <HBox className="CartItemDesc">
      <VBox align="flex-start">
        <h2 style={{margin:0}}>{item.product.name}</h2>
        <p className="" style={{margin:0}}>qty: { item.count}</p>
      </VBox>
    </HBox>
    <HBox spacing={1}>
      <VBox>
        <Button nerdFontClass="nf-cod-add_small" style={{ margin: "0.1rem" }} mode="Aqua" onClick={()=>{dispatch({type:"Add", item:item.product})}} />
        <Button nerdFontClass="nf-fa-minus" style={{margin:"0.1rem"}} mode="Yellow" onClick={()=>{dispatch({type:"Remove", item:item.product})}} />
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
      <VBox className="CartItems" align="center" justify="center" spacing={1}>
          {cart.items.map(i => <Item key={i.product.id} item={i} />)}
          {cart.items.length === 0 ? <h3 style={{placeSelf:"center"}}>You have nothing in your cart.</h3> : <></>}
        </VBox>
      </VBox>
  </div>
}
