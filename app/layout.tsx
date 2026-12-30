import "./globals.css";
export const metadata = {
  icons: { icon: [{url:"/favicon.ico",sizes:"16x16 32x32 48x48"},{url:"/favicon.svg",type:"image/svg+xml"},{url:"/favicon-32x32.png",sizes:"32x32",type:"image/png"}], apple: [{url:"/apple-touch-icon.png",sizes:"180x180",type:"image/png"}] }, title: "EvolveMyCo — Websites, Business Systems & AI Integration", description: "EvolveMyCo builds websites, management systems and AI-powered tools for shops, mills, traders and new online businesses. English and Urdu." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
