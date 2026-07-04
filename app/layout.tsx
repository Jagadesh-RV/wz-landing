import "./globals.css";

export const metadata = {
  title: "Wedzat - Your Wedding Platform",
  description: "Plan your dream wedding with Wedzat. Find trusted vendors, manage your guest list, and organize your perfect wedding day.",
  openGraph: {
    title: "Wedzat - Your Wedding Platform",
    description: "Plan your dream wedding with Wedzat. Find trusted vendors, manage your guest list, and organize your perfect wedding day.",
    url: "https://www.wedzat.com",
    type: "website",
    images: [
      {
        url: "https://www.wedzat.com/pics/logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedzat - Your Wedding Platform",
    description: "Plan your dream wedding with Wedzat",
    images: ["https://www.wedzat.com/pics/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preload" href="/pics/logo.png" as="image" />
        <link rel="preload" href="/icons/WedzatLogoMain.png" as="image" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
