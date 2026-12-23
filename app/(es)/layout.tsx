import { PortfolioLayout, viewport as portfolioViewport } from "@/components/PortfolioLayout";
import { portfolioMetadata } from "@/i18n/metadata";

export const viewport = portfolioViewport;
export const metadata = portfolioMetadata("es");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PortfolioLayout locale="es">{children}</PortfolioLayout>;
}
