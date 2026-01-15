import { Card, Text, Badge, Button, BlockStack, InlineStack, Box, Grid, TextField, Modal, Icon } from "../ui";
import { ImageIcon, EditIcon, DeleteIcon, PlusIcon, DragHandleIcon } from "@shopify/polaris-icons";
import { useState } from "react";
import { ImageEditModal } from "./ImageEditModal";
import { CustomOutOfStockModal } from "../storefront/CustomOutOfStock";

export function ProductCard({ product }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [showImageManager, setShowImageManager] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  
  // Mock initial images list based on product image + dummies
  const [images, setImages] = useState([
    { id: '1', src: product.image },
    { id: '2', src: 'https://placehold.co/200x200?text=Side' },
    { id: '3', src: 'https://placehold.co/200x200?text=Back' },
  ]);

  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const handleEditProduct = () => {
     window.open(`https://admin.shopify.com/store/dummy-store/products/${product.id}`, '_blank');
  };

  const handleAddImage = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setImages([...images, { id: newId, src: `https://placehold.co/200x200?text=New+${images.length + 1}` }]);
  };

  const handleRemoveImage = (id) => {
    setImages(images.filter(img => img.id !== id));
  };

  const handleEditImageClick = (img) => {
    setEditingImage(img);
    setModalOpen(true);
  };

  // Drag and Drop Handlers
  const onDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;
    
    const newImages = [...images];
    const draggedItem = newImages[draggedItemIndex];
    newImages.splice(draggedItemIndex, 1);
    newImages.splice(index, 0, draggedItem);
    
    setImages(newImages);
    setDraggedItemIndex(index);
  };

  const onDragEnd = () => {
    setDraggedItemIndex(null);
  };

  return (
    <>
      <Card padding="0">
        <BlockStack gap="0">
          <Box position="relative" padding="0">
             {/* Main Image View - Fixed Aspect Ratio */}
             <div style={{ 
                 width: '100%', 
                 paddingTop: '66%', /* 3:2 Aspect Ratio */
                 position: 'relative', 
                 backgroundColor: '#f6f6f7',
                 borderTopLeftRadius: 'var(--p-border-radius-200)',
                 borderTopRightRadius: 'var(--p-border-radius-200)',
                 overflow: 'hidden'
             }}>
                {images.length > 0 ? (
                    <img 
                      src={images[0].src} 
                      alt={product.title} 
                      style={{ 
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover' 
                      }} 
                    />
                ) : (
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6d7175' }}>
                        <Icon source={ImageIcon} tone="subdued" />
                    </div>
                )}
                <div style={{ position: 'absolute', top: 12, right: 12 }}>
                   <Badge tone={product.status === 'ACTIVE' ? 'success' : product.status === 'OUT_OF_STOCK' ? 'critical' : product.status === 'DRAFT' ? 'attention' : 'info'}>
                       {product.status.replace(/_/g, ' ')}
                   </Badge>
                </div>
             </div>
          </Box>
          
          <Box padding="400">
            <BlockStack gap="400">
              {/* Info Section with Min Height for alignment */}
              <div style={{ minHeight: '120px' }}>
                <BlockStack gap="200">
                  <Text variant="headingMd" as="h3" breakWord>{product.title}</Text>
                  <InlineStack align="space-between" blockAlign="center">
                      <Text variant="bodyMd" as="p" tone="subdued">{product.vendor}</Text>
                      <Text fontWeight="bold" variant="bodyLg">{product.price}</Text>
                  </InlineStack>
                  
                  <div style={{ marginTop: '8px' }}>
                    <InlineStack gap="200" wrap>
                    {product.tags.map(tag => (
                        <Badge key={tag} tone="info" size="small">{tag}</Badge>
                    ))}
                    </InlineStack>
                  </div>
                </BlockStack>
              </div>

              {/* Action Section */}
                <BlockStack gap="200">
                  <Button 
                      icon={ImageIcon} 
                      onClick={() => setShowImageManager(true)}
                      fullWidth
                      textAlign="left"
                  >
                      Manage images ({images.length})
                  </Button>
                  <Button variant="primary" onClick={handleEditProduct} fullWidth>
                      Edit product
                  </Button>
                </BlockStack>
            </BlockStack>
          </Box>
        </BlockStack>
      </Card>

      {/* Media Manager Modal - Large Workspace */}
      <Modal
        open={showImageManager}
        onClose={() => setShowImageManager(false)}
        title="Product Media"
        size="large"
        primaryAction={{
          content: 'Done',
          onAction: () => setShowImageManager(false),
        }}
      >
        <Modal.Section>
          <BlockStack gap="400">
            <InlineStack align="space-between" blockAlign="center">
                <Text variant="headingMd" as="h4">Media files</Text>
                <Button variant="primary" size="slim" onClick={handleAddImage} icon={PlusIcon}>Add image</Button>
            </InlineStack>
            
            <Box background="bg-surface-secondary" padding="600" borderRadius="200" borderStyle="dashed" borderWidth="025" borderColor="border">
                <Grid>
                    {images.map((img, index) => (
                        <Grid.Cell key={img.id} columnSpan={{ xs: 6, sm: 4, md: 3, lg: 3 }}>
                            <div 
                                draggable
                                onDragStart={(e) => onDragStart(e, index)}
                                onDragOver={(e) => onDragOver(e, index)}
                                onDragEnd={onDragEnd}
                                style={{ 
                                    position: 'relative', 
                                    aspectRatio: '1', 
                                    borderRadius: '8px', 
                                    overflow: 'hidden',
                                    border: '2px solid var(--p-color-border)',
                                    cursor: 'grab',
                                    backgroundColor: 'white',
                                    opacity: draggedItemIndex === index ? 0.3 : 1,
                                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: 'var(--p-shadow-100)'
                                }}
                            >
                                <img src={img.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                
                                <div style={{ 
                                    position: 'absolute', 
                                    bottom: 0, 
                                    left: 0, 
                                    right: 0, 
                                    background: 'rgba(0,0,0,0.7)', 
                                    display: 'flex', 
                                    justifyContent: 'center',
                                    padding: '8px',
                                    gap: '8px',
                                    zIndex: 4
                                }}>
                                    <Button 
                                        icon={EditIcon} 
                                        size="slim" 
                                        onClick={() => handleEditImageClick(img)} 
                                        accessibilityLabel="Edit image"
                                    />
                                    <Button 
                                        icon={DeleteIcon} 
                                        size="slim" 
                                        tone="critical"
                                        onClick={() => handleRemoveImage(img.id)} 
                                        accessibilityLabel="Delete image"
                                    />
                                </div>

                                <div style={{ 
                                    position: 'absolute', 
                                    top: 8, 
                                    right: 8, 
                                    padding: '4px',
                                    backgroundColor: 'rgba(255,255,255,0.9)',
                                    borderRadius: '6px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                    zIndex: 3
                                }}>
                                        <Icon source={DragHandleIcon} tone="subdued" />
                                </div>

                                {index === 0 && (
                                    <div style={{ position: 'absolute', top: 8, left: 8, zIndex: 2 }}>
                                        <Badge tone="success" size="small">Main</Badge>
                                    </div>
                                )}
                            </div>
                        </Grid.Cell>
                    ))}
                </Grid>
            </Box>
            
            <InlineStack align="center">
                <Text variant="bodySm" tone="subdued">You can drag images to change their display order.</Text>
            </InlineStack>
          </BlockStack>
        </Modal.Section>
      </Modal>

      {editingImage && (
        <ImageEditModal 
            open={modalOpen} 
            onClose={() => setModalOpen(false)} 
            imageSrc={editingImage.src} 
        />
      )}

      <CustomOutOfStockModal 
        open={showWaitlistModal} 
        onClose={() => setShowWaitlistModal(false)} 
        productName={product.title}
        heading="Back in Stock Notification"
      />
    </>
  );
}
