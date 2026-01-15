import { Frame as PolarisFrame } from "@shopify/polaris";

export function Frame({ children, ...props }) {
  return <PolarisFrame {...props}>{children}</PolarisFrame>;
}
