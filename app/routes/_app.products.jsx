import { Page, Grid, Layout } from "../components/ui";
import { useLoaderData } from "@remix-run/react";
import { json } from "@remix-run/node";
import { ProductCard } from "../components/products/ProductCard";
import { mockProducts } from "../data/products.mock";

export const loader = async () => {
    return json(mockProducts);
};

export default function Products() {
    const products = useLoaderData();

    return (
        <Page 
            title="Products" 
            primaryAction={{ content: 'Create product', disabled: true }}
        >
            <Layout>
                <Layout.Section>
                    <Grid>
                        {products.map(product => (
                            <Grid.Cell key={product.id} columnSpan={{ xs: 6, sm: 6, md: 3, lg: 3 }}>
                                <ProductCard product={product} />
                            </Grid.Cell>
                        ))}
                    </Grid>
                </Layout.Section>
            </Layout>
        </Page>
    );
}
