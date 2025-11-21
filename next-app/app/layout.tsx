import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { getStoreContext } from "@/lib/db";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "Storefront",
  description: "Multi-tenant Shopify-killer storefront",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storeContext = await getStoreContext();
  const theme = storeContext?.theme || {
    version: "1.0.0" as const,
    settings: {
      colors: {
        primary: "#000000",
        secondary: "#666666",
        background: "#ffffff",
        text: "#000000",
        accent: "#0070f3",
      },
      typography: {
        baseFont: "Inter, sans-serif",
        headingFont: "Inter, sans-serif",
        baseSize: "16px",
      },
      spacing: "8px",
      borderRadius: "4px",
    },
    pages: {
      home: [],
      collection: [],
      product: [],
    },
  };

  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider theme={theme}>
          {!storeContext || !storeContext.storeId ? (
            children
          ) : (
            <>
              <Navigation />
              {children}
            </>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
