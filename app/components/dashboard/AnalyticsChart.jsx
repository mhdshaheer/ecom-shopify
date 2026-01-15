import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, Text, BlockStack, InlineStack, Select, Box } from "../ui";
import { useState, useCallback } from "react";

export function AnalyticsChart({ data }) {
  const [view, setView] = useState("both");

  const handleViewChange = useCallback((value) => setView(value), []);

  const options = [
    { label: 'Sales & Profit', value: 'both' },
    { label: 'Sales only', value: 'sales' },
    { label: 'Profit only', value: 'profit' },
  ];

  return (
    <Card>
      <BlockStack gap="400">
        <InlineStack align="space-between" blockAlign="center">
          <Text variant="headingMd" as="h2">
            Performance Overview
          </Text>
          <InlineStack gap="300">
            <Box width="150px">
                <Select
                  label="Timeframe"
                  labelHidden
                  options={[
                    { label: 'Last 7 days', value: '7' },
                    { label: 'Last 30 days', value: '30' },
                    { label: 'Year to date', value: 'ytd' },
                  ]}
                  onChange={() => {}}
                  value="7"
                />
            </Box>
            <Box width="200px">
                <Select
                  label="View"
                  labelHidden
                  options={options}
                  onChange={handleViewChange}
                  value={view}
                />
            </Box>
          </InlineStack>
        </InlineStack>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1e3e5" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6d7175', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6d7175', fontSize: 12 }}
              />
              <Tooltip 
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              {(view === "both" || view === "sales") && (
                <Line
                  type="monotone"
                  name="Sales"
                  dataKey="sales"
                  stroke="#108043" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#108043', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              )}
              {(view === "both" || view === "profit") && (
                <Line
                  type="monotone"
                  name="Profit"
                  dataKey="profit"
                  stroke="#005bd3" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#005bd3', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </BlockStack>
    </Card>
  );
}
