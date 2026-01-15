import { Card as PolarisCard } from "@shopify/polaris";

export function Card({ children, ...props }) {
  return <PolarisCard {...props}>{children}</PolarisCard>;
}
