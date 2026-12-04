import "../globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { SiteDocument, siteMetadata } from "../site-document";

export const metadata = siteMetadata;

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteDocument theme="home">
      <ClerkProvider signInUrl="/sign-in" waitlistUrl="/early-access">
        {children}
      </ClerkProvider>
    </SiteDocument>
  );
}
