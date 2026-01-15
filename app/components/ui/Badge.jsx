import { Badge as PolarisBadge } from "@shopify/polaris";

export function Badge({ children, ...props }) {
  return <PolarisBadge {...props}>{children}</PolarisBadge>;
}
