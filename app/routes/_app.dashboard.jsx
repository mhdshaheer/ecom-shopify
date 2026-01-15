import { Page, Layout, BlockStack, Card, Text, Grid } from "../components/ui";
import { useLoaderData } from "@remix-run/react";
import { json } from "@remix-run/node";
import { MetricCard } from "../components/dashboard/MetricCard";
import { AnalyticsChart } from "../components/dashboard/AnalyticsChart";
import { LatestOrders } from "../components/dashboard/LatestOrders";
import { TopProducts } from "../components/dashboard/TopProducts";
import { mockAnalytics } from "../data/analytics.mock";

export const loader = async () => {
  return json(mockAnalytics);
};

export default function Dashboard() {
  const { summary, chartData, recentOrders, topProducts } = useLoaderData();

  return (
    <Page title="Dashboard">
      <Layout>
        {/* Top row: Key Highlights - using full width section */}
        <Layout.Section>
          <Grid>
             <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 3 }}>
                <MetricCard title="Total Sales" value={summary.sales} />
             </Grid.Cell>
             <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 3 }}>
                <MetricCard title="Total Profit" value={summary.profit} />
             </Grid.Cell>
             <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 3 }}>
                <MetricCard title="Returns" value={summary.returns} />
             </Grid.Cell>
             <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 3 }}>
                <MetricCard title="Fulfilled" value={summary.fulfilled} />
             </Grid.Cell>
          </Grid>
        </Layout.Section>

        {/* Column 1: Main Analytics and Tables */}
        <Layout.Section>
          <BlockStack gap="500">
             <AnalyticsChart data={chartData} />
             <LatestOrders orders={recentOrders} />
          </BlockStack>
        </Layout.Section>

        {/* Column 2: Secondary Metrics and Lists */}
        <Layout.Section variant="oneThird">
            <BlockStack gap="500">
                <BlockStack gap="400">
                    <Card>
                        <BlockStack gap="100">
                            <Text variant="headingSm" as="h3" tone="subdued">Online store conversion</Text>
                            <Text variant="headingLg" as="p">2.45%</Text>
                            <Text variant="bodySm" tone="subdued">0.5% from last week</Text>
                        </BlockStack>
                    </Card>
                    <Card>
                        <BlockStack gap="100">
                            <Text variant="headingSm" as="h3" tone="subdued">Total sessions</Text>
                            <Text variant="headingLg" as="p">45,671</Text>
                            <Text variant="bodySm" tone="success">12% growth</Text>
                        </BlockStack>
                    </Card>
                </BlockStack>
                
                <TopProducts products={topProducts} />
            </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
