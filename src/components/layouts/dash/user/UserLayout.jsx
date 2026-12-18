import { Outlet } from "react-router";
import { Header } from "../../../navigation";
import UserSidebar from "../../../navigation/dash/UserSidebar.jsx";

export default function UserLayout() {
  return (
    <div className="h-svh overflow-hidden bg-slate-50">
      <UserSidebar />

      <div className="fixed top-0 right-0 left-16 z-30 h-16 sm:left-20 lg:left-[280px]">
        <Header compact />
      </div>

      <div className="ml-16 h-svh overflow-y-auto overscroll-contain pt-16 sm:ml-20 lg:ml-[280px]">
        <Outlet />
      </div>
    </div>
  );
}
