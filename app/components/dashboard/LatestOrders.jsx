import { Card, Text, IndexTable, Badge, BlockStack, Box, Filters, Pagination, InlineStack, OptionList } from "../ui";
import { useState, useCallback } from "react";

export function LatestOrders({ orders }) {
  const [queryValue, setQueryValue] = useState("");
  const [status, setStatus] = useState([]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  const handleQueryValueChange = useCallback((value) => {
    setQueryValue(value);
    setPage(1); // Reset to first page on search
  }, []);
  
  const handleStatusChange = useCallback((value) => {
    setStatus(value);
    setPage(1); // Reset to first page on filter
  }, []);

  const handleQueryValueRemove = useCallback(() => setQueryValue(""), []);
  const handleStatusRemove = useCallback(() => setStatus([]), []);
  const handleClearAll = useCallback(() => {
    handleQueryValueRemove();
    handleStatusRemove();
  }, [handleQueryValueRemove, handleStatusRemove]);

  const filteredOrders = orders.filter((order) => {
    const matchesQuery = order.customer.toLowerCase().includes(queryValue.toLowerCase()) || 
                        order.id.toLowerCase().includes(queryValue.toLowerCase());
    const matchesStatus = status.length === 0 || status.includes(order.status);
    return matchesQuery && matchesStatus;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const pagedOrders = filteredOrders.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const resourceName = {
    singular: 'order',
    plural: 'orders',
  };

  const rowMarkup = pagedOrders.map(
    ({ id, customer, total, status, date }, index) => (
      <IndexTable.Row id={id} key={id} position={index}>
        <IndexTable.Cell>
          <Text variant="bodyMd" fontWeight="bold" as="span">
            #{id}
          </Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
            <Text variant="bodyMd" as="span">{customer}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
            <Text variant="bodyMd" tone="subdued" as="span">{date}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
            <Text variant="bodyMd" as="span">{total}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Badge tone={status === 'Paid' ? 'success' : status === 'Refunded' ? 'critical' : 'attention'}>
            {status}
          </Badge>
        </IndexTable.Cell>
      </IndexTable.Row>
    ),
  );

  const filters = [
    {
      key: 'status',
      label: 'Status',
      filter: (
        <OptionList
          title="Status"
          options={[
            { label: 'Paid', value: 'Paid' },
            { label: 'Pending', value: 'Pending' },
            { label: 'Refunded', value: 'Refunded' },
          ]}
          selected={status}
          onChange={handleStatusChange}
          allowMultiple
        />
      ),
      shortcut: true,
    },
  ];

  return (
    <Card padding="0">
      <Box padding="400">
          <BlockStack gap="400">
            <Text variant="headingMd" as="h2">Latest Orders</Text>
            <Filters
              queryValue={queryValue}
              filters={filters}
              onQueryChange={handleQueryValueChange}
              onQueryClear={handleQueryValueRemove}
              onClearAll={handleClearAll}
            />
          </BlockStack>
      </Box>
      <IndexTable
        resourceName={resourceName}
        itemCount={filteredOrders.length}
        selectable={false}
        headings={[
          { title: 'Order' },
          { title: 'Customer' },
          { title: 'Date' },
          { title: 'Total' },
          { title: 'Payment status' },
        ]}
      >
        {rowMarkup}
      </IndexTable>
      {totalPages > 1 && (
        <Box padding="400" borderBlockStartWidth="025" borderStyle="solid" borderColor="border">
            <InlineStack align="center">
                <Pagination
                    hasPrevious={page > 1}
                    onPrevious={() => setPage(page - 1)}
                    hasNext={page < totalPages}
                    onNext={() => setPage(page + 1)}
                />
            </InlineStack>
        </Box>
      )}
    </Card>
  );
}
