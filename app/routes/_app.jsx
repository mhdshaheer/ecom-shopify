import { Outlet } from "@remix-run/react";
import { AppFrame } from "../components/layout/AppFrame";

export default function AppLayout() {
  return (
    <AppFrame>
      <Outlet />
    </AppFrame>
  );
}
