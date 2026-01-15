import { Frame } from "../ui";
import { AppNavigation } from "./Navigation";

export function AppFrame({ children }) {
  return (
    <Frame navigation={<AppNavigation />}>
      {children}
    </Frame>
  );
}
