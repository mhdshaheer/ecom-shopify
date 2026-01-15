import { Card, Text, BlockStack } from "../ui";

export function MetricCard({ title, value }) {
  return (
    <Card>
      <BlockStack gap="100">
        <Text variant="headingSm" as="h3" tone="subdued">
          {title}
        </Text>
        <Text variant="headingLg" as="p" fontWeight="bold">
          {value}
        </Text>
      </BlockStack>
    </Card>
  );
}
