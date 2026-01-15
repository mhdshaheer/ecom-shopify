import { Card, Text, ResourceList, ResourceItem, Avatar, BlockStack, InlineStack, ProgressBar, Box } from "../ui";

export function TopProducts({ products }) {
  return (
    <Card padding="0">
      <Box padding="400">
          <Text variant="headingMd" as="h2">Top Selling Products</Text>
      </Box>
      <ResourceList
        resourceName={{ singular: 'product', plural: 'products' }}
        items={products}
        renderItem={(item) => {
          const { id, title, sales, price, inventory } = item;
          const inventoryTone = inventory < 20 ? 'critical' : 'success';
          
          return (
            <ResourceItem
              id={id}
              accessibilityLabel={`View details for ${title}`}
            >
              <BlockStack gap="200">
                  <InlineStack align="space-between" blockAlign="center">
                    <InlineStack gap="300" blockAlign="center">
                      <Avatar size="md" name={title} source={`https://placehold.co/40x40?text=${title.charAt(0)}`} />
                      <BlockStack gap="0">
                        <Text variant="bodyMd" fontWeight="bold" as="h3">
                          {title}
                        </Text>
                        <Text variant="bodySm" tone="subdued">
                          {sales} sales · {price}
                        </Text>
                      </BlockStack>
                    </InlineStack>
                  </InlineStack>
                  
                  <BlockStack gap="100">
                     <InlineStack align="space-between">
                        <Text variant="bodyXs" tone="subdued">Stock: {inventory}</Text>
                        <Text variant="bodyXs" tone="subdued">{inventory}%</Text>
                     </InlineStack>
                     <ProgressBar progress={Math.min(inventory, 100)} tone={inventoryTone} size="small" />
                  </BlockStack>
              </BlockStack>
            </ResourceItem>
          );
        }}
      />
    </Card>
  );
}
