import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Industries from './pages/Industries.jsx'
import Technologies from './pages/Technologies.jsx'
import Talent from './pages/Talent.jsx'
import Contact from './pages/Contact.jsx'
import PolicyPage from './pages/PolicyPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="industries" element={<Industries />} />
        <Route path="technologies" element={<Technologies />} />
        <Route path="talent" element={<Talent />} />
        <Route path="contact" element={<Contact />} />
        <Route path="terms-of-service" element={<PolicyPage type="terms" />} />
        <Route path="privacy-policy" element={<PolicyPage type="privacy" />} />
        <Route path="cookie-policy" element={<PolicyPage type="cookies" />} />
        <Route path="equal-opportunity" element={<PolicyPage type="equalOpportunity" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
