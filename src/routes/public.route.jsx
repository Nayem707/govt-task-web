import { Route } from 'react-router'
import { EPassportLayout } from '../components/layouts/epassport'
import { PublicLayout } from '../components/layouts/public'
import { About } from '../pages/public/about'
import { Contact } from '../pages/public/contact'
import { Fees } from '../pages/public/fees'
import { Instructions } from '../pages/public/instructions'
import { Landing } from '../pages/public/landing'
import { Status } from '../pages/public/status'
import { Steps } from '../pages/public/steps'
import { Urgent } from '../pages/public/urgent'

export const publicRoutes = (
  <>
    <Route element={<EPassportLayout />}>
      <Route index element={<Landing />} />
      <Route path="steps" element={<Steps />} />
      <Route path="urgent" element={<Urgent />} />
      <Route path="instructions" element={<Instructions />} />
      <Route path="fees" element={<Fees />} />
      <Route path="status" element={<Status />} />
      <Route path="contact" element={<Contact />} />
    </Route>
    <Route element={<PublicLayout />}>
      <Route path="about" element={<About />} />
    </Route>
  </>
)
