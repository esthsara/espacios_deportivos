import { Outlet } from "react-router-dom";
import SidebarDrawer from "@/components/mui/admin/SidebarDrawer";

export default function AdminLayout() {
  return (
    <SidebarDrawer>
      <div className="p-4">
        <span className="text-sm text-muted-foreground">Panel de administración</span>
        <Outlet /> {/*  Aquí se renderiza MiAreaPage u otra página */}
      </div>
    </SidebarDrawer>
  );
}
