"use client"
import { CartItem, useCart, useCartDispatch } from "@/app/Shop/CartContext";
import { VBox } from "../Box";

function Item({ item }: { item:CartItem }) {
  return <>

  </>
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
        <VBox className="CartItems">
          {cart.items.map(i => <Item key={i.product.id} item={i} />)}
          {cart.items.length === 0 ? <h3 style={{placeSelf:"center"}}>You have nothing in your cart.</h3> : <></>}
        </VBox>
      </VBox>
  </div>
}
