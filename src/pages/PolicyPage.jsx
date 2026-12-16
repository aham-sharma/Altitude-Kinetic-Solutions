import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const updated = 'December 17, 2026'
const email = 'Hr@altitudekinetics.com'

const policies = {
  terms: {
    title: 'Terms of Service',
    intro: 'These terms explain the basic rules for using the Altitude Kinetic Solutions website and contacting us about our consulting and talent services.',
    sections: [
      {
        title: 'Acceptance of Terms',
        paragraphs: [
          'By accessing or using this website, you agree to these Terms of Service. If you do not agree, please stop using the website.',
          'These terms apply to visitors, prospective clients, candidates, and other people who contact Altitude Kinetic Solutions through this website. A separate written agreement may govern any consulting, recruiting, or staffing engagement.'
        ],
      },
      {
        title: 'Accurate Information and Fair Use',
        paragraphs: ['When you contact us or share candidate or business information, provide information that is accurate to the best of your knowledge and that you are authorized to share.'],
        cards: [
          { title: 'For candidates', body: 'Keep resumes, work history, qualifications, and contact details current. Do not submit another person’s information without permission.' },
          { title: 'For organizations', body: 'Provide role requirements and business details you are authorized to share. Hiring decisions and employment terms remain with the relevant employer.' },
        ],
        note: 'Do not misuse the website, interfere with its operation, attempt unauthorized access, or submit unlawful, misleading, or harmful material.',
      },
      {
        title: 'Our Content and Intellectual Property',
        paragraphs: [
          'Unless a page says otherwise, the website’s text, branding, graphics, and original materials belong to Altitude Kinetic Solutions or are used with permission. They are protected by applicable intellectual property laws.',
          'You may view and share links to the website for personal or business reference. You may not reproduce, adapt, distribute, or commercially use website materials without prior written permission, except where the law permits.'
        ],
      },
      {
        title: 'Information and Privacy',
        paragraphs: [
          'Information submitted through the website is handled as described in our Privacy Policy. Please do not send confidential, sensitive, or proprietary information through a general contact form unless we have agreed on a secure way to receive it.',
          'Website content is general information about our services. It is not a promise of a particular hiring, consulting, project, or business outcome.'
        ],
        link: { label: 'Read our Privacy Policy', to: '/privacy-policy' },
      },
      {
        title: 'Website Availability and Updates',
        paragraphs: [
          'We may update, suspend, or remove website content or features as our services and operations change. We aim to keep information useful and current, but do not guarantee uninterrupted availability or that every page will always be error-free.',
          'We may revise these terms by publishing an updated version here. The “Last updated” date indicates when this page was most recently revised. Your continued use of the website after a revision means you accept the updated terms.'
        ],
      },
      {
        title: 'Limits of Responsibility',
        paragraphs: [
          'To the extent permitted by applicable law, Altitude Kinetic Solutions is not responsible for indirect or consequential loss arising from use of, or inability to use, this informational website. Nothing in these terms limits responsibility that cannot legally be limited.',
          'These terms do not replace any signed client, supplier, or candidate agreement. If a signed agreement conflicts with these website terms, the signed agreement applies to that engagement.'
        ],
      },
      {
        title: 'Applicable Law and Contact',
        paragraphs: [
          'These terms are interpreted under applicable United States and Wyoming law, without limiting any consumer protections that apply where you live. Any dispute will be handled in a court with proper jurisdiction, subject to applicable law.',
          'Questions about these terms can be sent to our team. Please identify the page or section you are asking about.'
        ],
        contact: true,
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy describes how Altitude Kinetic Solutions handles information shared through this website and in conversations about our consulting, recruitment, and technology services.',
    sections: [
      {
        title: 'Our Privacy Approach',
        paragraphs: [
          'We use personal information for clear business purposes, such as responding to enquiries, discussing services, and supporting recruitment or client requests. We aim to collect only information relevant to those purposes.',
          'This policy covers information collected through this website. A separate notice or agreement may apply to a specific recruiting process, client engagement, or service.'
        ],
      },
      {
        title: 'Information We May Receive',
        paragraphs: ['The information depends on how you interact with us. It may include:'],
        cards: [
          { title: 'Contact and business details', body: 'Name, email address, phone number, organization, subject, message, and your selected communication preferences, including any text-message opt-in.' },
          { title: 'Candidate and professional details', body: 'If you send them to us, a resume, work history, skills, qualifications, availability, and related recruitment information.' },
          { title: 'Basic technical information', body: 'Information a browser or hosting service may record to deliver, protect, and troubleshoot the website, such as device, browser, and request data.' },
        ],
      },
      {
        title: 'How We Use Information',
        paragraphs: ['We may use information to:'],
        bullets: [
          'Respond to messages and discuss the services you asked about.',
          'Assess candidate experience against relevant opportunities when a candidate has shared information for that purpose.',
          'Coordinate recruitment, consulting, staffing, and related business conversations.',
          'Operate, secure, maintain, and improve this website and our communications, including recording and respecting your contact preferences.',
          'Meet legal obligations and protect our rights, people, and services.'
        ],
      },
      {
        title: 'When Information Is Shared',
        paragraphs: [
          'We do not sell personal information collected through this website. We may share relevant information with service providers that help operate the website or handle communications, including our hosting and contact-form delivery providers, under their applicable terms and safeguards.',
          'If you ask us to consider you for a role, relevant candidate information may be shared with a prospective employer or client for that opportunity. We may also disclose information when required by law or when reasonably necessary to protect people, rights, or services.'
        ],
        note: 'If you opt in to text messages on the contact form, we record that choice with your enquiry. The website form sends enquiries to us by email; it does not itself send text messages.',
        callout: 'We do not send candidate information to a prospective employer for a specific opportunity without a relevant recruitment purpose and appropriate authorization.',
      },
      {
        title: 'Safeguards and Retention',
        paragraphs: [
          'We use reasonable administrative and technical measures intended to protect information. No method of transmission or storage is completely secure, so please avoid sending sensitive information through a general website form.',
          'We retain information for as long as needed for the purpose it was collected, to manage our business relationship, and to meet legal or recordkeeping obligations. Retention periods depend on the information and context.'
        ],
      },
      {
        title: 'Your Choices and Privacy Requests',
        paragraphs: [
          'Depending on where you live, you may have rights to request access to, correction of, or deletion of personal information, or to object to or limit certain uses. We may need to verify your identity and may retain information where the law allows or requires us to do so.',
          'To make a privacy request or ask a question, email us at the address below. Please do not include sensitive identity documents in your first message.'
        ],
        contact: true,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro: 'This page explains the small amount of browser storage used by the Altitude Kinetic Solutions website and how you can manage it.',
    sections: [
      {
        title: 'What Cookies and Browser Storage Do',
        paragraphs: [
          'Cookies are small files that websites can store in your browser. Websites may also use local storage, which keeps a small value in your browser for a later visit.',
          'Our current site uses browser local storage to remember your light or dark theme preference. Hosting and security services may also use technical storage needed to deliver and protect the site.'
        ],
      },
      {
        title: 'How This Website Uses Storage',
        paragraphs: ['The current website uses storage for limited operational purposes:'],
        cards: [
          { title: 'Display preference', body: 'A local storage setting remembers whether you selected light or dark mode on this device.' },
          { title: 'Site delivery and protection', body: 'Our website hosting or security providers may use strictly operational technologies to route requests, prevent abuse, or keep the site available.' },
        ],
      },
      {
        title: 'Analytics and Advertising',
        paragraphs: [
          'We have not added an analytics or advertising cookie system to this website. If that changes, we will update this policy and provide any choices required by applicable law.'
        ],
      },
      {
        title: 'Managing Your Preferences',
        paragraphs: [
          'You can clear or block cookies and local storage through your browser settings. Clearing the theme preference may reset the site to its default appearance. Blocking technical storage may affect some site features or availability.'
        ],
      },
      {
        title: 'Policy Updates and Contact',
        paragraphs: [
          'We may update this policy when the website’s storage practices change or when legal requirements change. The latest revision date appears above.',
          'Questions about cookies or browser storage can be sent to our team.'
        ],
        contact: true,
      },
    ],
  },
  equalOpportunity: {
    title: 'Equal Opportunity Statement',
    intro: 'Altitude Kinetic Solutions is committed to fair, respectful, and inclusive professional interactions across our consulting and talent services.',
    sections: [
      {
        title: 'Fair and Respectful Treatment',
        paragraphs: [
          'We seek to evaluate candidates and work with clients based on relevant skills, experience, qualifications, and role or business requirements. We do not tolerate unlawful discrimination or harassment in our own work and expect professional, respectful conduct in our interactions.',
          'Employment decisions for roles with a client are made by the relevant employer. We can share role information and help coordinate recruitment, but cannot guarantee an interview, offer, or hiring outcome.'
        ],
      },
      {
        title: 'Questions or Accessibility Requests',
        paragraphs: ['If you have a concern about a recruitment interaction or need an accessibility accommodation to communicate with us, please contact our team. We will make reasonable efforts to respond and discuss an appropriate next step.'],
        contact: true,
      },
    ],
  },
}

function PolicySection({ section, index }) {
  const id = `section-${index + 1}`
  return (
    <section id={id} tabIndex="-1" className="policy-card scroll-mt-28">
      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--blue-electric)] mb-3">Section {String(index + 1).padStart(2, '0')}</p>
      <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--ice)] mb-4">{index + 1}. {section.title}</h2>
      <div className="space-y-4 text-sm md:text-base leading-relaxed text-[var(--slate)]">
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.cards && <div className="grid gap-3 sm:grid-cols-2">{section.cards.map((card) => (
          <div className="policy-detail" key={card.title}><h3>{card.title}</h3><p>{card.body}</p></div>
        ))}</div>}
        {section.bullets && <ul className="policy-bullets">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.note && <p className="policy-callout">{section.note}</p>}
        {section.callout && <p className="policy-callout">{section.callout}</p>}
        {section.link && <p><a className="policy-link" href={section.link.to}>{section.link.label} →</a></p>}
        {section.contact && <div className="policy-detail"><h3>Altitude Kinetic Solutions</h3><p>For questions or requests about this policy, contact us at <a className="policy-link" href={`mailto:${email}`}>{email}</a>.</p><p>30 N Gould St Ste R, Sheridan, WY 82801</p></div>}
      </div>
    </section>
  )
}

export default function PolicyPage({ type }) {
  const policy = policies[type] ?? policies.terms
  const pageRef = useRef(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo('.policy-header',
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
      gsap.fromTo('.policy-toc',
        { autoAlpha: 0, x: -18 },
        { autoAlpha: 1, x: 0, duration: 0.65, delay: 0.12, ease: 'power3.out' }
      )

      gsap.utils.toArray('.policy-card').forEach((card) => {
        gsap.fromTo(card,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, page)

    return () => context.revert()
  }, [type])

  function handleSectionNavigation(event, sectionId) {
    event.preventDefault()
    const section = document.getElementById(sectionId)
    if (!section) return

    const hash = `#${sectionId}`
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.focus({ preventScroll: true })
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })

    if (!reduceMotion) {
      gsap.fromTo(section,
        { boxShadow: '0 0 0 0 rgba(47, 111, 237, 0)' },
        { boxShadow: '0 0 0 2px rgba(47, 111, 237, 0.5)', duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }
      )
    }
  }

  return (
    <div ref={pageRef} className="max-w-7xl mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-20 policy-page">
      <header className="policy-header mb-12 md:mb-16">
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[var(--blue-electric)] mb-5">Legal &amp; Policy</p>
        <h1 className="font-display text-4xl md:text-6xl font-semibold text-[var(--ice)] leading-tight">{policy.title}</h1>
        <p className="max-w-3xl mt-5 text-[var(--slate)] md:text-lg leading-relaxed">{policy.intro}</p>
        <p className="mt-6 font-mono text-[10px] tracking-wider uppercase text-[var(--slate-dim)]">Last updated: {updated}</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        <aside className="policy-toc">
          <h2 className="font-display font-semibold text-[var(--ice)] border-b border-white/10 pb-4 mb-4">On this page</h2>
          <nav aria-label={`${policy.title} sections`} className="space-y-2">
            {policy.sections.map((section, index) => (
              <a
                className="policy-toc-link"
                href={`#section-${index + 1}`}
                onClick={(event) => handleSectionNavigation(event, `section-${index + 1}`)}
                key={section.title}
              >
                {index + 1}. {section.title}
              </a>
            ))}
          </nav>
          <div className="policy-detail mt-5"><h3>Policy questions</h3><p>Contact <a className="policy-link" href={`mailto:${email}`}>{email}</a></p><p>30 N Gould St Ste R<br />Sheridan, WY 82801</p></div>
        </aside>
        <div className="space-y-6">
          {policy.sections.map((section, index) => <PolicySection section={section} index={index} key={section.title} />)}
        </div>
      </div>
    </div>
  )
}
