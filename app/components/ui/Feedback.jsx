import { ProgressBar as PolarisProgressBar, Divider as PolarisDivider } from "@shopify/polaris";

export function ProgressBar({ ...props }) {
  return <PolarisProgressBar {...props} />;
}

export function Divider({ ...props }) {
  return <PolarisDivider {...props} />;
}
