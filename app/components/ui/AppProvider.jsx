import { AppProvider as PolarisAppProvider } from "@shopify/polaris";

export function AppProvider({ children, ...props }) {
  return <PolarisAppProvider {...props}>{children}</PolarisAppProvider>;
}
