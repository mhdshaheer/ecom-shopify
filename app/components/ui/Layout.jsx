import { BlockStack as PolarisBlockStack, InlineStack as PolarisInlineStack, Box as PolarisBox, Layout as PolarisLayout, Grid as PolarisGrid } from "@shopify/polaris";

export function BlockStack({ children, ...props }) {
  return <PolarisBlockStack {...props}>{children}</PolarisBlockStack>;
}

export function InlineStack({ children, ...props }) {
  return <PolarisInlineStack {...props}>{children}</PolarisInlineStack>;
}

export function Box({ children, ...props }) {
    return <PolarisBox {...props}>{children}</PolarisBox>;
}

export function Layout({ children, ...props }) {
    return <PolarisLayout {...props}>{children}</PolarisLayout>;
}

Layout.Section = PolarisLayout.Section;
Layout.AnnotatedSection = PolarisLayout.AnnotatedSection;

export function Grid({ children, ...props }) {
    return <PolarisGrid {...props}>{children}</PolarisGrid>;
}

Grid.Cell = PolarisGrid.Cell;
