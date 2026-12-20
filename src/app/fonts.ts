import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
// Kov's brand face, for the Kov page and its boards.
const chakra = Chakra_Petch({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-chakra" });

/** The font variables, for the <html> element. */
export const fontVariables = `${inter.variable} ${jetbrains.variable} ${chakra.variable}`;
