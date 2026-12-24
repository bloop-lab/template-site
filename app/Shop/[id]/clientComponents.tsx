"use client"

import Button from "@/app/components/Button";
import { useCart, useCartDispatch } from "../CartContext";
import { Product } from "@/app/ExampleValues";

export function ShopClientButtons({ product }:{product:Product}) {
  const dispatch = useCartDispatch()
  const cart = useCart()
  return <>
    <Button label="ADD TO CART" fat mode="Blue" onClick={()=>{dispatch({type:"Add", item:product})}} />
    <div style={{
      display: "grid",
      justifyContent: "center",
      alignItems:"center"
    }}>
      <Button style={{gridArea:"1 / 1"}} nerdFontClass="nf-fa-shopping_cart" onClick={() => { dispatch({ type: "Toggle Cart" }) }} />
      {cart.items.reduce((sum, i) => sum + i.count, 0) > 0 && !cart.showCart ? <p className="cart-notification" style={{ gridArea: "1 / 1" }}>{cart.items.reduce((sum, i) => sum + i.count, 0)}</p>:""}
    </div>
  </>
}
