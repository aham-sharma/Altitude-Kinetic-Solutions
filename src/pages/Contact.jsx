import { useState, useEffect, useRef } from 'react'
import emailjs from '@emailjs/browser'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import ContourDivider from '../components/ContourDivider.jsx'
import TextReveal from '../components/TextReveal.jsx'
import MagneticButton from '../components/MagneticButton.jsx'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const initialForm = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  company: '',
  subject: '',
  message: '',
  termsAccepted: false,
  smsConsent: false,
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const heroRef = useRef(null)
  const formRef = useRef(null)
  const asideRef = useRef(null)
  const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

  // Hero — immediate
  useEffect(() => {
    if (!heroRef.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.2 })
      gsap.fromTo('.contact-desc', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // Form fields reveal
  useEffect(() => {
    if (!formRef.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      const fields = formRef.current.querySelectorAll('.form-field')
      gsap.fromTo(fields, { opacity: 0, y: 40, scale: 0.98 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: formRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      })
      const button = formRef.current.querySelector('.submit-btn')
      if (button) {
        gsap.fromTo(button, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.7)', delay: 0.5,
          scrollTrigger: { trigger: formRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        })
      }
    }, formRef.current)
    return () => ctx.revert()
  }, [])

  // Aside cards
  useEffect(() => {
    if (!asideRef.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      const cards = asideRef.current.querySelectorAll('.aside-card')
      gsap.fromTo(cards, { opacity: 0, x: 60, scale: 0.95 }, {
        opacity: 1, x: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: asideRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      })
    }, asideRef.current)
    return () => ctx.revert()
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function validate() {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'Please enter your first name.'
    if (form.phone.trim() && !/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) next.phone = 'That number doesn\u2019t look right.'
    if (form.smsConsent && !form.phone.trim()) next.phone = 'Enter a phone number to opt in to text messages.'
    if (!form.email.trim()) next.email = 'Please enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Please tell us how we can help.'
    if (!form.termsAccepted) next.termsAccepted = 'Please agree to the Terms of Service before sending.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (!isConfigured) { setStatus('error'); return }
    setStatus('sending')
    try {
      const fullName = [form.firstName.trim(), form.lastName.trim()].filter(Boolean).join(' ')
      const enquiry = [
        `Company: ${form.company.trim() || 'Not provided'}`,
        `Subject: ${form.subject.trim() || 'Not provided'}`,
        `Message: ${form.message.trim()}`,
        `Terms of Service accepted: ${form.termsAccepted ? 'Yes' : 'No'}`,
        `SMS consent: ${form.smsConsent ? 'Opted in' : 'Not opted in'}`,
      ].join('\n')
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: fullName,
        title: form.subject.trim() || 'Website enquiry',
        from_name: fullName,
        email: form.email.trim(),
        from_email: form.email.trim(),
        phone_number: form.phone.trim() || 'Not provided',
        company_name: form.company.trim() || 'Not provided',
        subject: form.subject.trim() || 'Website enquiry',
        purpose: enquiry,
        message: enquiry,
        terms_accepted: form.termsAccepted ? 'Yes' : 'No',
        sms_consent: form.smsConsent ? 'Opted in' : 'Not opted in',
        to_email: 'Altitude.kinetic.Solutions@gmail.com',
      }, { publicKey: PUBLIC_KEY })
      setStatus('sent')
      setForm(initialForm)
    } catch (err) {
      console.error('Contact form delivery failed:', err)
      setStatus('error')
    }
  }

  return (
    <div>
      <section ref={heroRef} className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16 md:pt-28">
        <p className="contact-subtitle font-mono text-[12px] tracking-[0.3em] uppercase text-[var(--blue-electric)] mb-6">Get in Touch</p>
        <TextReveal as="h1" className="font-display font-semibold text-4xl md:text-6xl text-[var(--ice)] max-w-3xl leading-tight" delay={0.1} stagger={0.05}>
          Let's Build Something Extraordinary Together
        </TextReveal>
        <p className="contact-desc mt-6 max-w-2xl text-[var(--slate)] text-lg leading-relaxed">
          Whether you need SAP consulting, AI solutions, IT expertise, or top technology talent — share your requirements and we'll get back to you within one business day.
        </p>
      </section>

      <ContourDivider />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16 grid items-start gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <aside ref={asideRef} className="aside-card glass-card contact-info-card p-6 md:p-7">
          <div className="flex items-center gap-3 mb-3">
            <span className="contact-info-icon" aria-hidden="true">⌖</span>
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[var(--ice)]">Contact Information</h2>
          </div>
          <p className="text-[var(--slate)] text-sm leading-relaxed mb-7">Tell us what your team is working on. We’ll connect you with the right person and get back to you within one business day.</p>

          <div className="space-y-5">
            <div className="flex gap-3 items-start">
              <span className="contact-info-icon contact-info-icon-blue" aria-hidden="true">✉</span>
              <div><p className="contact-detail-label">Email address</p><a href="mailto:Hr@altitudekinetics.com" className="font-semibold text-sm text-[var(--ice)] hover:text-[var(--blue-electric)] transition-colors">Hr@altitudekinetics.com</a></div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="contact-info-icon contact-info-icon-violet" aria-hidden="true">⌖</span>
              <div><p className="contact-detail-label">Corporate office</p><p className="font-semibold text-sm leading-snug text-[var(--ice)]">30 N Gould St Ste R<br />Sheridan, WY 82801</p></div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="contact-info-icon contact-info-icon-blue" aria-hidden="true">◷</span>
              <div><p className="contact-detail-label">Global presence</p><p className="font-semibold text-sm text-[var(--ice)]">United States · Canada · India</p><p className="mt-1 text-xs text-[var(--slate)]">We typically reply within one business day.</p></div>
            </div>
          </div>

          <div className="contact-services-panel mt-7">
            <p className="contact-detail-label mb-2">How we can help</p>
            <p className="text-sm text-[var(--ice)]/90 leading-relaxed">SAP consulting · AI solutions · Enterprise IT · Technology recruitment</p>
          </div>
        </aside>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="contact-form-card glass-card p-6 md:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--ice)]">Send Us a Message</h2>
            <p className="mt-2 text-sm text-[var(--slate)]">Share a little about your needs and our team will be in touch.</p>
          </div>

          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <div className="form-field">
              <label htmlFor="firstName" className="contact-field-label">First name <span className="text-red-400">*</span></label>
              <input id="firstName" name="firstName" type="text" autoComplete="given-name" required value={form.firstName} onChange={handleChange} placeholder="Your first name" aria-invalid={Boolean(errors.firstName)} className="contact-input" />
              {errors.firstName && <p className="contact-field-error">{errors.firstName}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="lastName" className="contact-field-label">Last name</label>
              <input id="lastName" name="lastName" type="text" autoComplete="family-name" value={form.lastName} onChange={handleChange} placeholder="Your last name" className="contact-input" />
            </div>
            <div className="form-field">
              <label htmlFor="email" className="contact-field-label">Email address <span className="text-red-400">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} className="contact-input" />
              {errors.email && <p className="contact-field-error">{errors.email}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="phone" className="contact-field-label">Phone number</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" aria-invalid={Boolean(errors.phone)} className="contact-input" />
              {errors.phone && <p className="contact-field-error">{errors.phone}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="company" className="contact-field-label">Company name</label>
              <input id="company" name="company" type="text" autoComplete="organization" value={form.company} onChange={handleChange} placeholder="Your organization" className="contact-input" />
            </div>
            <div className="form-field">
              <label htmlFor="subject" className="contact-field-label">Subject</label>
              <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="How can we help?" className="contact-input" />
            </div>
          </div>

          <div className="form-field mt-4">
            <label htmlFor="message" className="contact-field-label">Message <span className="text-red-400">*</span></label>
            <textarea id="message" name="message" rows={5} required value={form.message} onChange={handleChange} placeholder="Tell us about your project, technology needs, or talent requirements..." aria-invalid={Boolean(errors.message)} className="contact-input resize-y" />
            {errors.message && <p className="contact-field-error">{errors.message}</p>}
          </div>

          <div className="sms-consent form-field mt-5">
            <div className="flex items-start gap-3">
              <input id="termsAccepted" name="termsAccepted" type="checkbox" required checked={form.termsAccepted} onChange={handleChange} aria-invalid={Boolean(errors.termsAccepted)} className="sms-consent-checkbox" />
              <label htmlFor="termsAccepted" className="text-xs leading-relaxed text-[var(--slate)]">
                I agree to the <Link className="contact-legal-link" to="/terms-of-service">Terms of Service</Link> and acknowledge the <Link className="contact-legal-link" to="/privacy-policy">Privacy Policy</Link>.
              </label>
            </div>
            {errors.termsAccepted && <p className="contact-field-error ml-7">{errors.termsAccepted}</p>}
          </div>

          <div className="sms-consent form-field mt-3">
            <div className="flex items-start gap-3">
              <input id="smsConsent" name="smsConsent" type="checkbox" checked={form.smsConsent} onChange={handleChange} className="sms-consent-checkbox" />
              <label htmlFor="smsConsent" className="text-xs leading-relaxed text-[var(--slate)]">
                I agree to receive promotional and informational text messages from Altitude Kinetic Solutions at the phone number provided. Consent is optional and is not a condition of receiving services.
              </label>
            </div>
            <p className="mt-2 pl-7 text-[11px] leading-relaxed text-[var(--slate)]">
              Message frequency may vary; message and data rates may apply. Reply STOP to opt out. Read our <Link className="contact-legal-link" to="/privacy-policy">Privacy Policy</Link> and <Link className="contact-legal-link" to="/terms-of-service">Terms of Service</Link>.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-start gap-3">
            <MagneticButton strength={0.2} className="submit-btn">
              <button type="submit" disabled={status === 'sending'} className="contact-submit-button">
                {status === 'sending' ? 'Sending…' : <>Send message <span aria-hidden="true">↗</span></>}
              </button>
            </MagneticButton>
            {status === 'sent' && <p className="text-sm text-[var(--blue-electric)]">Message sent — we’ll be in touch shortly.</p>}
            {status === 'error' && !isConfigured && <p className="text-sm text-amber-400">Email delivery isn’t wired up yet — add your EmailJS keys to <code className="mx-1 px-1.5 py-0.5 bg-white/5 rounded">.env</code>.</p>}
            {status === 'error' && isConfigured && <p role="alert" className="text-sm text-red-400">We couldn’t send your message. Please try again or <a className="contact-legal-link" href="mailto:Hr@altitudekinetics.com">email us directly</a>.</p>}
          </div>
        </form>
      </section>
    </div>
  )
}
