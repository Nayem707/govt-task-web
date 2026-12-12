import { Outlet } from "react-router";
import { DisclaimerBanner, Footer, Header } from "../../navigation";

export default function PublicLayout() {
  return (
    <div className="epassport-page text-ink-900 min-h-svh bg-white font-sans antialiased">
      <DisclaimerBanner />
      <Header />
      <Outlet />
      <img
        src="/images/footer_top_bg.png"
        alt=""
        aria-hidden="true"
        className="block h-auto w-full"
        loading="lazy"
        decoding="async"
      />
      <Footer />
    </div>
  );
}
