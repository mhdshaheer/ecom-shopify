import { Page, Layout, Card, Text, BlockStack, InlineStack, Button } from "../components/ui";

export default function Index() {
  return (
    <Page title="Welcome to Shopify Admin App">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text as="p" variant="bodyLg">
                This is a simulated Shopify Embedded App built with Remix and Polaris.
              </Text>
              <InlineStack gap="300">
                <Button variant="primary" url="/dashboard">Go to Dashboard</Button>
                <Button url="/products">View Products</Button>
                <Button url="/storefront-preview">View Storefront Component</Button>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
