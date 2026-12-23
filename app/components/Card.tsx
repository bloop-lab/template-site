import Link from "next/link";
import { HBox, VBox } from "./Box";

interface CardProps{
  image: string
  name: string
  description: string
  price: number
  tags: string[]
  href: string
}

export default function Card({
  image,
  name,
  description,
  price,
  tags,
  href
}:CardProps) {
  return <Link href={href} style={{textDecoration:"none"}}>
    <VBox className="Card" align="flex-start">
      <div className="CardImage product-image" style={{backgroundImage:`URL("/${image}"), URL("${image}")`}} />
      <VBox className="CardInfo" align="flex-start" style={{width:"90%"}}>
        <p className="CardName bolder">{name}</p>
        <p className="CardDescription">{description}</p>
        <HBox justify="space-between" style={{width:"100%"}}>
          <HBox className="tag-list" spacing={0.2}>
            {tags.filter((t, i)=> tags.indexOf(t) === i).sort((a,b)=> a.toLocaleLowerCase().localeCompare(b.toLocaleLowerCase())).map(t => <p className="tag" key={t}>{t}</p>)}
          </HBox>
          <p className="CardPrice">{Math.floor(price*100)/100} $</p>
        </HBox>
      </VBox>
    </VBox>
  </Link>
}
