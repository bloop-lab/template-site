"use client"
import { createContext, Dispatch, ReactNode, useContext, useEffect, useReducer, useState } from "react";
import { Product } from "../ExampleValues";

export interface CartState{
  items: CartItem[],
  showCart: boolean,
  loaded: boolean
}

export interface CartItem{
  count: number,
  product: Product,
}

export type CartAction =
  | { type: "Add", item: Product }
  | { type: "Remove", item: Product }
  | { type: "Delete", item: Product }
  | { type: "Show Cart" }
  | { type: "Hide Cart" }
  | { type: "Toggle Cart" }
  | { type: "Hydrate", items: CartItem[] }

export function cartReducer(c: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'Add': {
      if (!c.items.find(i => i.product.id === action.item.id)) return { ...c, items: [...c.items, {count:1, product:action.item}]}
      return {
        ...c,
        items: c.items.map(i => {
          if (i.product.id === action.item.id) {
            return { ...i, count: i.count + 1 }
          } else {
            return i
          }
        })
      }
    }
    case 'Remove': {
      if (!c.items.find(i => i.product.id === action.item.id)) return c
      return {
        ...c,
        items: c.items.map(i => {
          if (i.product.id === action.item.id) {
            return { ...i, count: Math.max(i.count - 1, 1) }
          } else {
            return i
          }
        }),
      }
    }
    case 'Delete': {
      return {...c, items: c.items.filter(i => i.product.id !== action.item?.id) }
    }
    case "Toggle Cart": {
      return {...c, showCart:!c.showCart}
    }
    case "Hide Cart": {
      return {...c, showCart:false}
    }
    case "Show Cart": {
      return {...c, showCart:true}
    }
    case "Hydrate": {
      return {...c, items:action.items, loaded:true}
    }
    default: {
      return c
    }
  }
}

export const CartContext = createContext<CartState | null>(null)
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null)

export default function CartProvider({children}:{children:ReactNode}) {
  const [state, dispatch] = useReducer(
    cartReducer,
    { showCart: false, items: [], loaded:false})
  // Load once, after hydration
    useEffect(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("cartItems") ?? "null")
        if (saved?.items) dispatch({ type: "Hydrate", items: saved.items })
      } catch {
        // ignore corrupted or unavailable storage
      }
    }, [])

  useEffect(() => {
    if (!state.loaded) return
    localStorage.setItem("cartItems", JSON.stringify(state))
  }, [state])

  return (
    <CartContext value={state}>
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
