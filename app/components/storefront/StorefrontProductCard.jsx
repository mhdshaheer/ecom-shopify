import { Card, Text, Button, BlockStack, InlineStack, Box, Badge } from "../ui";
import { useState } from "react";
import { CustomOutOfStockModal } from "./CustomOutOfStock";

export function StorefrontProductCard({ product }) {
  const [showWaitlist, setShowWaitlist] = useState(false);
  const isOutOfStock = product.status === 'OUT_OF_STOCK';

  return (
    <>
      <div style={{ 
        height: '100%',
        transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)',
        cursor: 'pointer',
        borderRadius: 'var(--p-border-radius-200)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 12px 24px -10px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      >
        <Card padding="0">
          <BlockStack gap="0">
            <Box position="relative">
              <div style={{ 
                  width: '100%', 
                  paddingTop: '100%', 
                  position: 'relative', 
                  backgroundColor: '#f6f6f7',
                  borderTopLeftRadius: 'var(--p-border-radius-200)',
                  borderTopRightRadius: 'var(--p-border-radius-200)',
                  overflow: 'hidden'
              }}>
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    style={{ 
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }} 
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  
                  {/* Out of Stock Badge - Top Left */}
                  {isOutOfStock && (
                      <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 3 }}>
                          <Badge tone="critical">Sold Out</Badge>
                      </div>
                  )}
                  
                  {/* Offer Badge - Top Right */}
                  {product.discount && !isOutOfStock && (
                      <div style={{ 
                          position: 'absolute', 
                          top: 12, 
                          right: 12, 
                          zIndex: 3,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: '700',
                          letterSpacing: '0.5px',
                          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                          textTransform: 'uppercase'
                      }}>
                          {product.discount}
                      </div>
                  )}
              </div>
            </Box>
            
            <Box padding="400">
              <BlockStack gap="400">
                <div style={{ minHeight: '100px' }}>
                  <BlockStack gap="100">
                    <Text variant="bodySm" tone="subdued">{product.vendor}</Text>
                    <Text variant="bodyMd" fontWeight="bold" as="h3" breakWord>{product.title}</Text>
                    <div style={{ marginTop: '4px' }}>
                        <Text variant="bodyLg" fontWeight="bold" tone="success">{product.price}</Text>
                    </div>
                  </BlockStack>
                </div>

                {isOutOfStock ? (
                  <Button 
                      variant="primary" 
                      onClick={() => setShowWaitlist(true)}
                      fullWidth
                  >
                      Notify me
                  </Button>
                ) : (
                  <Button variant="primary" fullWidth>
                      Add to cart
                  </Button>
                )}
              </BlockStack>
            </Box>
          </BlockStack>
        </Card>
      </div>

      <CustomOutOfStockModal 
        open={showWaitlist} 
        onClose={() => setShowWaitlist(false)} 
        productName={product.title}
      />
    </>
  );
}
