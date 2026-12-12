import { Outlet } from "react-router";
import { DisclaimerBanner, Footer, Header } from "../../navigation";

export default function PublicLayout() {
  return (
    <div className="epassport-page text-ink-900 min-h-svh bg-white font-sans antialiased">
      <DisclaimerBanner />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
