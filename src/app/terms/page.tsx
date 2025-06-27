import ContactUs from '@/components/sections/main/ContactUs'

export default function TermsOfUsePage() {
  return (
    <main className='text-page small'>
      <section className='text-page__container'>
        <h1 className='text-page__name'>Terms of Use</h1>
        <h1 className='text-page__company'>InSol Group</h1>
        <hr />
        <h3>1. Acceptance of Terms</h3>
        <p>By using our website, you agree to comply with these Terms of Use</p>
        <h3>2. Use of the Website</h3>
        <p>
          You agree not to misuse the site or submit false, illegal, or harmful content through the
          contact form.
        </p>
        <h3>3. Intellectual Property</h3>
        <p>
          All content on this site (logo, text, visuals) belongs to InSol Group LLC unless otherwise
          stated.
        </p>
        <h3>4. Limitation of Liability</h3>
        <p>
          We do our best to ensure accurate content but are not liable for any errors, downtime, or
          damages arising from use of the site.
        </p>
        <h3>5. External Links</h3>
        <p>
          Our site may link to third-party websites. We are not responsible for their content or
          data practices.
        </p>
        <h3>6. Modifications</h3>
        <p>
          We reserve the right to update or change these terms at any time. Continued use
          constitutes acceptance of changes.
        </p>

        <h3>7. Contact</h3>
        <p>
          For questions about these Terms:&nbsp;
          <a href='mailto:hello@insolgroup.dev' target='_blank'>
            hello@insolgroup.dev
          </a>
        </p>
      </section>
      <ContactUs />
    </main>
  )
}
