import { Manrope } from "next/font/google";
import Contact from "./Contact";
import Cta from "./Cta";
import Legal from "./Legal";
import Links from "./Links";

const manrope = Manrope({ subsets: ["latin"] });

export default function Footer() {
  return (
    <footer className={`${manrope.className} w-full bg-[#25292c] antialiased`}>
      <Cta />
      <Links />
      <Contact />
      <Legal />
    </footer>
  );
}
