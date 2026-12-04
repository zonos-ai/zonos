import { MarketingHome, homeMetadata } from "../marketing-home";

export const metadata = homeMetadata;

export default function HomePage() {
  return <MarketingHome pathname="/home" />;
}
