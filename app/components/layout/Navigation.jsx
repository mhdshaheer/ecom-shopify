import { Navigation } from "../ui";
import { HomeIcon, ProductIcon } from "@shopify/polaris-icons";
import { useLocation, useNavigate } from "@remix-run/react";
import { useCallback } from "react";

export function AppNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  // We manually handle navigation to ensure SPA feel if needed, though Polaris Link usually takes care of it.
  // Using explicit onClick with useNavigate ensures client-side routing.
  
  return (
    <Navigation location={location.pathname}>
      <Navigation.Section
        items={[
          {
            label: "Dashboard",
            icon: HomeIcon,
            selected: location.pathname === "/dashboard",
            onClick: () => navigate("/dashboard"),
          },
          {
            label: "Products",
            icon: ProductIcon,
            selected: location.pathname.startsWith("/products"),
            onClick: () => navigate("/products"),
          },
        ]}
      />
    </Navigation>
  );
}
