import Link from "next/link";
import { HBox, VBox } from "../components/Box";

export default function Contact() {
  return <>
    <VBox>
      <VBox align="flex-start">
        <h1>Reach out!</h1>
        <VBox align="flex-start" spacing={1}>
          <HBox spacing={1}>
            <i className="nf nf-fa-instagram"/> <Link href="https://www.instagram.com/">@example</Link>
          </HBox>
          <HBox spacing={1}>
            <i className="nf nf-fa-twitter"/> <Link href="https://www.x.com/">@example</Link>
          </HBox>
        </VBox>
      </VBox>
    </VBox>
  </>
}
