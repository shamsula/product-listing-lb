import type { Metadata } from "next";
import "../global-styles.scss";

export const metadata: Metadata = {
  title: "Product Listing",
  description: "Mock e-commerce product listing page",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;