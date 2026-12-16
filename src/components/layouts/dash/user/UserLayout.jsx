import { useSelector } from "react-redux";
import { Outlet } from "react-router";
import { Header } from "../../../navigation";

export default function UserLayout() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-svh text-slate-100">
      <Header />
      <Outlet />
    </div>
  );
}
