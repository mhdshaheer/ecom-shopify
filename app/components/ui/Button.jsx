import { Button as PolarisButton } from "@shopify/polaris";

export function Button({ children, ...props }) {
  return <PolarisButton {...props}>{children}</PolarisButton>;
}
