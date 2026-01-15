import { Modal, RangeSlider, BlockStack, InlineStack, Button, TextField, Text, Box, Icon } from "../ui";
import { useState, useCallback } from "react";
import { RotateLeftIcon, RotateRightIcon, MagicIcon } from "@shopify/polaris-icons";

export function ImageEditModal({ open, onClose, imageSrc }) {
  const [contrast, setContrast] = useState(50);
  const [rotation, setRotation] = useState(0);
  const [prompt, setPrompt] = useState("");

  const handleContrastChange = useCallback((value) => setContrast(value), []);
  const handlePromptChange = useCallback((value) => setPrompt(value), []);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit Media"
      primaryAction={{
        content: 'Apply changes',
        onAction: onClose,
      }}
      secondaryActions={[
        {
          content: 'Cancel',
          onAction: onClose,
        },
      ]}
    >
      <Modal.Section>
        <BlockStack gap="500">
          <Box background="bg-surface-secondary" borderRadius="200" padding="400">
            <div style={{ 
                textAlign: 'center', 
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                minHeight: '300px'
            }}>
               <img 
                  src={imageSrc} 
                  alt="Editing preview" 
                  style={{ 
                      maxWidth: '100%', 
                      maxHeight: '400px', 
                      transform: `rotate(${rotation}deg)`,
                      filter: `contrast(${contrast + 50}%)`,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: 'var(--p-shadow-200)',
                      borderRadius: '4px'
                  }} 
               />
            </div>
          </Box>

          <BlockStack gap="400">
             <TextField
               label="AI Magic Prompt"
               prefix={<Icon source={MagicIcon} />}
               value={prompt}
               onChange={handlePromptChange}
               placeholder="Describe magic changes (e.g. 'Add a sunset background')"
               autoComplete="off"
               helpText="Our AI will generate transformations based on your description."
             />

             <BlockStack gap="100">
                <Text variant="headingSm" as="h4">Adjustments</Text>
                <RangeSlider
                  label="Contrast"
                  value={contrast}
                  onChange={handleContrastChange}
                  min={0}
                  max={100}
                  output
                />
             </BlockStack>
             
             <BlockStack gap="200">
                <Text variant="headingSm" as="h4">Crop Ratio</Text>
                <InlineStack gap="200">
                   <Button size="slim" pressed>Original</Button>
                   <Button size="slim">1:1 Square</Button>
                   <Button size="slim">4:3 Portrait</Button>
                   <Button size="slim">16:9 Landscape</Button>
                </InlineStack>
             </BlockStack>

             <BlockStack gap="200">
                <Text variant="headingSm" as="h4">Orientation</Text>
                <InlineStack gap="300" align="start">
                    <Button icon={RotateLeftIcon} onClick={() => setRotation(r => r - 90)}>Rotate Left</Button>
                    <Button icon={RotateRightIcon} onClick={() => setRotation(r => r + 90)}>Rotate Right</Button>
                </InlineStack>
             </BlockStack>
          </BlockStack>
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}
