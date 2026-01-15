import { Tooltip as PolarisTooltip } from "@shopify/polaris";

export function Tooltip({ children, ...props }) {
  return <PolarisTooltip {...props}>{children}</PolarisTooltip>;
}
