import { useState, useCallback, useMemo } from "react";
import { StorefrontProductCard } from "../components/storefront/StorefrontProductCard";
import { AppProvider, Page, Layout, Grid, Box, Text, BlockStack, InlineStack, TextField, Select, Pagination, Icon, Card, Button } from "../components/ui";
import { SearchIcon, SortAscendingIcon, FilterIcon } from "@shopify/polaris-icons";
import { mockProducts } from "../data/products.mock";

export default function StorefrontPreview() {
  const [searchValue, setSearchValue] = useState("");
  const [sortValue, setSortValue] = useState("featured");
  const [filterValue, setFilterValue] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = mockProducts.filter(p => p.status !== 'DRAFT');

    // Search
    if (searchValue) {
      const query = searchValue.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.vendor.toLowerCase().includes(query)
      );
    }

    // Filter by Availability
    if (filterValue === 'in-stock') {
      result = result.filter(p => p.status === 'ACTIVE');
    } else if (filterValue === 'out-of-stock') {
      result = result.filter(p => p.status === 'OUT_OF_STOCK');
    }

    // Sorting
    if (sortValue === 'price-low') {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortValue === 'price-high') {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortValue === 'title-az') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [searchValue, sortValue, filterValue]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleSearchChange = useCallback((value) => {
    setSearchValue(value);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((value) => {
    setSortValue(value);
    setCurrentPage(1);
  }, []);

  const handleFilterChange = useCallback((value) => {
    setFilterValue(value);
    setCurrentPage(1);
  }, []);

  return (
    <AppProvider i18n={{}}>
      <div style={{ minHeight: '100vh', backgroundColor: '#fafafb', padding: '40px 0' }}>
        <Page title="Storefront Preview" backAction={{ content: 'Back to Admin', url: '/dashboard' }}>
          <Layout>
            <Layout.Section>
                {/* Header Section */}
                <Box paddingBlockEnd="800">
                    <BlockStack gap="200">
                        <Text variant="headingXl" as="h1">New Arrivals</Text>
                        <Text variant="bodyLg" tone="subdued">Discover our latest collection, designed for everyday comfort and style.</Text>
                    </BlockStack>
                </Box>

                {/* Filters & Tools */}
                <Box paddingBlockEnd="600">
                    <Card padding="400">
                        <BlockStack gap="400">
                            <Grid>
                                <Grid.Cell columnSpan={{ xs: 6, sm: 6, md: 4, lg: 4 }}>
                                    <TextField
                                        label="Search products"
                                        labelHidden
                                        value={searchValue}
                                        onChange={handleSearchChange}
                                        placeholder="Search by name or brand..."
                                        prefix={<Icon source={SearchIcon} tone="subdued" />}
                                        autoComplete="off"
                                    />
                                </Grid.Cell>
                                <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 4, lg: 4 }}>
                                    <Select
                                        label="Filter by"
                                        labelHidden
                                        options={[
                                            { label: 'All Availability', value: 'all' },
                                            { label: 'In Stock', value: 'in-stock' },
                                            { label: 'Out of Stock', value: 'out-of-stock' },
                                        ]}
                                        value={filterValue}
                                        onChange={handleFilterChange}
                                    />
                                </Grid.Cell>
                                <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 4, lg: 4 }}>
                                    <Select
                                        label="Sort by"
                                        labelHidden
                                        options={[
                                            { label: 'Featured', value: 'featured' },
                                            { label: 'Price: Low to High', value: 'price-low' },
                                            { label: 'Price: High to Low', value: 'price-high' },
                                            { label: 'Alphabetically: A-Z', value: 'title-az' },
                                        ]}
                                        value={sortValue}
                                        onChange={handleSortChange}
                                    />
                                </Grid.Cell>
                            </Grid>
                        </BlockStack>
                    </Card>
                </Box>
                
                {/* Product Grid */}
                {paginatedProducts.length > 0 ? (
                    <BlockStack gap="800">
                        <Grid>
                            {paginatedProducts.map(product => (
                                <Grid.Cell key={product.id} columnSpan={{ xs: 6, sm: 3, md: 4, lg: 4 }}>
                                    <StorefrontProductCard product={product} />
                                </Grid.Cell>
                            ))}
                        </Grid>
                        
                        {/* Pagination */}
                        {totalPages > 1 && (
                            <Box paddingBlockStart="400">
                                <InlineStack align="center">
                                    <Pagination
                                        hasPrevious={currentPage > 1}
                                        onPrevious={() => setCurrentPage(prev => prev - 1)}
                                        hasNext={currentPage < totalPages}
                                        onNext={() => setCurrentPage(prev => prev + 1)}
                                        label={`Page ${currentPage} of ${totalPages}`}
                                    />
                                </InlineStack>
                            </Box>
                        )}
                    </BlockStack>
                ) : (
                    <Box padding="800">
                        <BlockStack gap="400" align="center">
                            <Text variant="headingMd" as="h2">No products found</Text>
                            <Text tone="subdued">Try adjusting your filters or search terms to find what you're looking for.</Text>
                            <Button onClick={() => { setSearchValue(""); setFilterValue("all"); setSortValue("featured"); }}>
                                Clear all filters
                            </Button>
                        </BlockStack>
                    </Box>
                )}

                <Box paddingBlockStart="800">
                    <InlineStack align="center">
                        <Text tone="subdued">Showing {paginatedProducts.length} of {filteredProducts.length} products</Text>
                    </InlineStack>
                </Box>
            </Layout.Section>
          </Layout>
        </Page>
      </div>
    </AppProvider>
  );
}
