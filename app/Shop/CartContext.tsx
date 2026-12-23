"use client";
import { createContext, Dispatch, ReactNode, useContext, useReducer } from "react";
import { Product } from "../ExampleValues";

export interface CartItem{
  count: number,
  product: Product
}

export type CartAction =
  | { type: "Create", item: Product }
  | { type: "Add", item: Product }
  | { type: "Delete", item: Product }
  | { type: "Show Cart" }
  | { type: "Hide Cart" }
  | { type: "Toggle Cart" }

export function cartReducer({
  items,
  showCart = false
}: { items: CartItem[], showCart: boolean}, action: CartAction) {
  switch (action.type) {
    case 'Create': {
      if (action.item) return { showCart:showCart, items:[...items, { count: 1, product: action.item }]}
      else return {items:items, showCart:showCart}
    }
    case 'Add': {
      return {
        showCart: showCart,
        items: items.map(i => {
          if (i.product.id === action.item.id) {
            return { ...i, count: i.count + 1 }
          } else {
            return i
          }
        })
      }
    }
    case 'Delete': {
      return {showCart: showCart, items: items.filter(i => i.product.id !== action.item?.id) }
    }
    case "Toggle Cart": {
      return {items:items, showCart:!showCart}
    }
    case "Hide Cart": {
      return {items:items, showCart:false}
    }
    case "Show Cart": {
      return {items:items, showCart:true}
    }
    default: {
      return {items:items, showCart:showCart}
    }
  }
}

export const CartContext = createContext<{ items: CartItem[], showCart: boolean} | null>(null)
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null)

export default function CartProvider({children}:{children:ReactNode}) {
  const [items, dispatch] = useReducer(cartReducer, {showCart:false, items:[]})
  return (
    <CartContext value={items}>
      <CartDispatchContext value={dispatch}>
        { children }
      </CartDispatchContext>
    </CartContext>
  );
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}

export function useCartDispatch() {
  const ctx = useContext(CartDispatchContext)
  if (!ctx) throw new Error("useCartDispatch must be used within CartProvider")
  return ctx
}
