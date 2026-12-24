"use client"
import Link from "next/link";
import { HBox, Spacer, VBox } from "./Box";
import Button from "./Button";
import { useCart, useCartDispatch } from "../Shop/CartContext";
import { useContext } from "react";
import { Product } from "../ExampleValues";

interface CardProps{
  product: Product
  href:string
}

export default function Card({
  product,
  href
}: CardProps) {
  const dispatch = useCartDispatch();
  const cart = useCart()

  return <VBox className="Card" align="flex-start">
    <Link href={href} className="CardImage" style={{textDecoration:"none"}} >
      <div className=" product-image" style={{backgroundImage:`URL("/${product.imgPath}"), URL("${product.imgPath}")`, width:"100%", height:"100%"}} />
    </Link>
    <VBox className="CardInfo" align="flex-start" style={{ width: "90%" }}>
      <HBox justify="space-between" style={{}}>
        <VBox align="flex-start" >
          <p className="CardName bolder">{product.name}</p>
          <p className="CardDescription">{product.shortDescription}</p>
        </VBox>
        <Spacer/>
        <Button mode="Blue" label="Add to cart" style={{ minWidth: "fit-content" }} onClick={() => {
          dispatch({ type: "Add", item: product })
          console.log("added a ", product.name)
          console.log(cart)
        }} />
      </HBox>
      <HBox justify="space-between" style={{width:"100%"}}>
        <HBox className="tag-list" spacing={0.2}>
          {product.tags.filter((t, i)=> product.tags.indexOf(t) === i).sort((a,b)=> a.toLocaleLowerCase().localeCompare(b.toLocaleLowerCase())).map(t => <p className="tag" key={t}>{t}</p>)}
        </HBox>
        <p className="CardPrice" style={{textWrap:"nowrap"}}>{Math.floor(product.price*100)/100} $</p>
      </HBox>
    </VBox>
  </VBox>
}
