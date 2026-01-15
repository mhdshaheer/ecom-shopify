import { useState, useCallback, useEffect } from "react";
import { BlockStack, TextField, Button, Text, Box, Modal, Icon, InlineStack } from "../ui";
import { EmailIcon, NotificationIcon, LockIcon, ArrowLeftIcon, CheckCircleIcon } from "@shopify/polaris-icons";

export function CustomOutOfStockModal({ open, onClose, productName, heading = "Waitlist" }) {
  const [step, setStep] = useState("email"); // 'email', 'otp', 'success'
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  // Timer logic for resend
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Reset modal state when closed
  useEffect(() => {
    if (!open) {
        setTimeout(() => {
            setStep("email");
            setEmail("");
            setOtp("");
            setTimer(0);
        }, 300); // Wait for exit animation
    }
  }, [open]);

  const handleSendOTP = useCallback(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        setStep("otp");
        setTimer(30); // 30 seconds cooldown
    }, 1000);
  }, []);

  const handleVerifyOTP = useCallback(() => {
    setLoading(true);
    // Simulate verification
    setTimeout(() => {
        setLoading(false);
        setStep("success");
        setTimeout(onClose, 2000);
    }, 1200);
  }, [onClose]);

  const primaryAction = step === "email" 
    ? {
        content: 'Get verification code',
        onAction: handleSendOTP,
        disabled: !email || !email.includes('@'),
        loading: loading
      }
    : step === "otp"
    ? {
        content: 'Verify & Subscribe',
        onAction: handleVerifyOTP,
        disabled: otp.length < 6,
        loading: loading
      }
    : null; // No primary action on success step

  const secondaryActions = step === "otp" 
    ? [
        {
          content: 'Back',
          onAction: () => setStep("email"),
        }
      ]
    : step === "email"
    ? [
        {
          content: 'Cancel',
          onAction: onClose,
        }
      ]
    : [];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={step === 'success' ? "" : heading}
      primaryAction={primaryAction}
      secondaryActions={secondaryActions}
    >
      <div style={{ borderBottom: step === 'success' ? 'none' : '1px solid var(--p-color-border-subdued)' }}>
        <Box padding="600" background={step === 'success' ? 'bg-surface-success-subdued' : 'bg-surface-secondary'}>
            <BlockStack gap="400">
                <InlineStack gap="400" blockAlign="center">
                    <div style={{ 
                        padding: '12px', 
                        backgroundColor: 'white', 
                        borderRadius: '12px', 
                        boxShadow: 'var(--p-shadow-100)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: step === 'success' ? 'var(--p-color-text-success)' : 'var(--p-color-icon-info)'
                    }}>
                        <Icon source={step === 'email' ? NotificationIcon : step === 'otp' ? LockIcon : CheckCircleIcon} tone={step === 'success' ? 'success' : 'info'} />
                    </div>
                    <BlockStack gap="100">
                        <Text variant="headingMd" as="h3">
                            {step === 'email' ? 'Be the first to know' : step === 'otp' ? 'Confirm your email' : 'Subscription confirmed!'}
                        </Text>
                        <Text tone="subdued">
                            {step === 'email' 
                                ? "We'll alert you the moment this item returns."
                                : step === 'otp' 
                                ? `We sent a 6-digit code to ${email}`
                                : `We'll notify ${email} once it's back.`}
                        </Text>
                    </BlockStack>
                </InlineStack>
            </BlockStack>
        </Box>
      </div>

      <Modal.Section>
        {step === 'email' && (
            <BlockStack gap="500">
                <Text tone="subdued" as="p" variant="bodyMd">
                    The <strong>{productName}</strong> is high in demand and currently out of stock. Verify your email to receive priority notification.
                </Text>
                
                <TextField
                    label="Email address"
                    type="email"
                    value={email}
                    onChange={(val) => setEmail(val)}
                    placeholder="e.g. alex.smith@example.com"
                    autoComplete="email"
                    prefix={<Icon source={EmailIcon} tone="subdued" />}
                    helpText="A verification code will be sent to this address."
                />
            </BlockStack>
        )}

        {step === 'otp' && (
            <BlockStack gap="500">
                <BlockStack gap="200">
                    <Text variant="bodyMd" as="p">
                        Please enter the 6-digit verification code sent to your inbox.
                    </Text>
                    <div style={{ maxWidth: '240px' }}>
                        <TextField
                            label="Verification code"
                            type="text"
                            value={otp}
                            onChange={(val) => setOtp(val.replace(/\D/g, '').slice(0, 6))}
                            placeholder="· · · · · ·"
                            autoComplete="off"
                            prefix={<Icon source={LockIcon} tone="subdued" />}
                            inputMode="numeric"
                        />
                    </div>
                </BlockStack>
                
                <InlineStack gap="200" blockAlign="center">
                    {timer > 0 ? (
                        <Text tone="subdued" variant="bodySm">Resend code in {timer}s</Text>
                    ) : (
                        <>
                            <Text tone="subdued" variant="bodySm">Didn't receive it?</Text>
                            <Button variant="tertiary" size="slim" onClick={handleSendOTP} disabled={loading}>Resend code</Button>
                        </>
                    )}
                </InlineStack>
            </BlockStack>
        )}

        {step === 'success' && (
            <Box padding="400">
                <BlockStack gap="400" align="center">
                    <Text variant="bodyLg" alignment="center">
                        You're all set! We've saved your request for <strong>{productName}</strong>. 
                        We'll reach out to <strong>{email}</strong> the moment it's available.
                    </Text>
                </BlockStack>
            </Box>
        )}
      </Modal.Section>
    </Modal>
  );
}
