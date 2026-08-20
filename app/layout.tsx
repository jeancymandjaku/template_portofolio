import type { Metadata } from "next";
import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const OutfitFont = Outfit({
  subsets: ["latin"],weight:["400","500","600","700"]
});

const OvoFont = Ovo({
  subsets: ["latin"],weight:["400"]
});


export const metadata: Metadata = {
  title: "Next.js 13 Portfolio Template",
  description: "Build a template for your portfolio using Next.js 13 and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${OutfitFont.className} ${OvoFont.className} h-full antialiased leading-8 overflow-x-hidden scoll-smooth dark:bg-darkTheme dark:text-white`}
    >
      <body className="min-h-full flex flex-col  ">{children}</body>
    </html>
  );
}
