import { IndexTable as PolarisIndexTable, useIndexResourceState } from "@shopify/polaris";

export function IndexTable({ children, ...props }) {
  return <PolarisIndexTable {...props}>{children}</PolarisIndexTable>;
}

IndexTable.Cell = PolarisIndexTable.Cell;
IndexTable.Row = PolarisIndexTable.Row;
IndexTable.ScrollContainer = PolarisIndexTable.ScrollContainer;

export { useIndexResourceState };
