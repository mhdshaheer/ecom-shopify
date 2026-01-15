import { Text as PolarisText } from "@shopify/polaris";

export function Text({ children, ...props }) {
  return <PolarisText {...props}>{children}</PolarisText>;
}
