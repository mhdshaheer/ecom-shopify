import { Navigation as PolarisNavigation } from "@shopify/polaris";

export function Navigation({ children, ...props }) {
    const NavComp = PolarisNavigation;
    // We attach Sections and other sub-components if needed, 
    // but Polaris Navigation usually has Section as a property.
    return <NavComp {...props}>{children}</NavComp>;
}

Navigation.Section = PolarisNavigation.Section;
Navigation.Item = PolarisNavigation.Item;
