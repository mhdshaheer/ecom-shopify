import { Modal as PolarisModal } from "@shopify/polaris";

export function Modal({ children, ...props }) {
  return <PolarisModal {...props}>{children}</PolarisModal>;
}

Modal.Section = PolarisModal.Section;
