import { Route } from "react-router";
import { PublicLayout } from "../components/layouts/public";
import { About } from "../pages/public/about";
import { Contact } from "../pages/public/contact";
import { Fees } from "../pages/public/fees";
import { Instructions } from "../pages/public/instructions";
import { Landing } from "../pages/public/landing";
import { Status } from "../pages/public/status";
import { Steps } from "../pages/public/steps";
import { Services } from "../pages/public/services";
import { Urgent } from "../pages/public/urgent";

export const publicRoutes = (
  <Route element={<PublicLayout />}>
    <Route index element={<Landing />} />
    <Route path="steps" element={<Steps />} />
    <Route path="urgent" element={<Urgent />} />
    <Route path="instructions" element={<Instructions />} />
    <Route path="fees" element={<Fees />} />
    <Route path="status" element={<Status />} />
    <Route path="services" element={<Services />} />
    <Route path="contact" element={<Contact />} />
    <Route path="about" element={<About />} />
  </Route>
);
