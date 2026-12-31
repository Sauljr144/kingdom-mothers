import { Playfair_Display, Raleway } from "next/font/google";

/** Heading typeface. Used through the `font-heading` class. */
export const headingFont = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

/** Body typeface. Used through the `font-body` class. */
export const bodyFont = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
});
