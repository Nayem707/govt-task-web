import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  InformationCircleIcon,
  LockClosedIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import Button from "../../../components/ui/Button.jsx";
import { login } from "../../../features/auth";

const fieldClass =
  "block w-full rounded-xl border border-ink-300 bg-white py-3 pr-4 pl-10 text-ink-900 shadow-sm outline-none transition placeholder:text-ink-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  function signIn(role) {
    dispatch(login({ name: email.split("@")[0] || "User", email, role }));
    navigate(role === "admin" ? "/admin" : "/app");
  }

  function onSubmit(event) {
    event.preventDefault();
    signIn("user");
  }

  function onAdminSignIn(event) {
    if (!event.currentTarget.form.reportValidity()) return;
    signIn("admin");
  }

  return (
    <main className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-white">
      <div
        aria-hidden="true"
        className="bg-brand-200/30 pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <section className="mx-auto w-full max-w-xl text-center lg:text-left">
          <span className="border-brand-200 text-brand-700 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3.5 py-1.5 text-xs font-semibold tracking-wide shadow-sm backdrop-blur-sm">
            <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
            বাংলাদেশ ই-পাসপোর্ট সেবা
          </span>
          <h1 className="text-ink-900 mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="block">ই-পাসপোর্ট সেবায়</span>
            <span className="text-brand-800 block">স্বাগতম</span>
          </h1>
          <p className="text-ink-600 mx-auto mt-4 max-w-lg text-base leading-relaxed lg:mx-0">
            আবেদন-সংক্রান্ত ড্যাশবোর্ডে প্রবেশ করতে আপনার ইমেইল ও পাসওয়ার্ড ব্যবহার
            করুন।
          </p>
          <div className="mt-6 inline-flex max-w-full items-start gap-3 rounded-2xl border border-white/80 bg-white/70 p-4 text-left shadow-sm backdrop-blur-xl">
            <span className="bg-brand-50 text-brand-700 grid h-10 w-10 shrink-0 place-items-center rounded-xl">
              <InformationCircleIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-ink-900 text-sm font-bold">স্থানীয় ডেমো সেশন</p>
              <p className="text-ink-600 mt-1 text-sm leading-relaxed">
                ব্যবহারকারী অথবা প্রশাসক হিসেবে প্রবেশ করে সংশ্লিষ্ট ড্যাশবোর্ড খুলুন।
              </p>
            </div>
          </div>
        </section>

        <section className="w-full">
          <form
            aria-labelledby="login-title"
            onSubmit={onSubmit}
            className="ring-brand-700/10 mx-auto w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 shadow-xl ring-1 shadow-emerald-950/10 backdrop-blur-xl sm:p-8"
          >
            <div className="mb-6 flex items-start gap-3">
              <span className="bg-brand-50 text-brand-700 grid h-11 w-11 shrink-0 place-items-center rounded-xl">
                <LockClosedIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="login-title"
                  className="text-ink-900 text-xl font-extrabold"
                >
                  প্রবেশ করুন
                </h2>
                <p className="text-ink-500 mt-1 text-sm">
                  স্থানীয় সেশন খুলতে ইমেইল ও পাসওয়ার্ড দিন।
                </p>
              </div>
            </div>

            <label
              htmlFor="login-email"
              className="text-ink-700 block text-sm font-semibold"
            >
              ইমেইল
            </label>
            <div className="relative mt-2">
              <EnvelopeIcon
                className="text-ink-500 pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={fieldClass}
              />
            </div>

            <label
              htmlFor="login-password"
              className="text-ink-700 mt-5 block text-sm font-semibold"
            >
              পাসওয়ার্ড
            </label>
            <div className="relative mt-2">
              <LockClosedIcon
                className="text-ink-500 pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="login-password"
                name="password"
                type={passwordVisible ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={fieldClass}
                style={{ paddingRight: "3rem" }}
              />
              <button
                type="button"
                className="text-ink-500 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-brand-600 absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label={
                  passwordVisible ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখান"
                }
                aria-pressed={passwordVisible}
                style={{ right: "0.5rem" }}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? (
                  <EyeSlashIcon className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <EyeIcon className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>

            <Button type="submit" className="mt-6 w-full">
              ব্যবহারকারী হিসেবে প্রবেশ করুন
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="compact"
              className="mt-3 w-full"
              onClick={onAdminSignIn}
            >
              <BuildingOffice2Icon className="h-4 w-4" aria-hidden="true" />
              প্রশাসক হিসেবে প্রবেশ করুন
            </Button>

            <p className="text-ink-500 mt-6 text-center text-sm">
              নতুন অ্যাকাউন্ট প্রয়োজন?{" "}
              <Link
                to="/register"
                className="text-brand-800 hover:text-brand-900 font-semibold underline-offset-4 hover:underline"
              >
                নিবন্ধন করুন
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
