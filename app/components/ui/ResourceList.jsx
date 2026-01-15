import { ResourceList as PolarisResourceList, ResourceItem as PolarisResourceItem, Avatar as PolarisAvatar } from "@shopify/polaris";

export function ResourceList({ children, ...props }) {
  return <PolarisResourceList {...props}>{children}</PolarisResourceList>;
}

export function ResourceItem({ children, ...props }) {
  return <PolarisResourceItem {...props}>{children}</PolarisResourceItem>;
}

export function Avatar({ ...props }) {
  return <PolarisAvatar {...props} />;
}
