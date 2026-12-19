import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_Mono } from "next/font/google";
import "@/app/sass/globals.sass";
import { HBox } from "./components/Box";
import Header from "./components/statics/Header";
import { AppContextProvider } from "./AppContext";
import Aside from "./components/statics/Aside";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

const notoMono = Noto_Sans_Mono({
  variable: "--font-noto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Template site",
  description: "https://github.com/bloop-lab/template-site",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="en"
      className={`${notoMono.variable} ${notoSans.variable}`}
    >
      <AppContextProvider>
        <body className="">
          <Header />
          <Aside />
          <div id="Article">
            {children}
          </div>
          <HBox className="Footer">
            <p>MIT License, Bloop Lab, 2026</p>
          </HBox>
        </body>
      </AppContextProvider>
    </html>
  );
}
