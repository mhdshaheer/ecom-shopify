import { Page as PolarisPage } from "@shopify/polaris";

export function Page({ children, ...props }) {
  return <PolarisPage {...props}>{children}</PolarisPage>;
}
