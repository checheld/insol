import ContactUs from '@/components/sections/main/ContactUs'

export default function PrivacyPage() {
  return (
    <main className='text-page big'>
      <section className='text-page__container'>
        <h1 className='text-page__name'>Privacy policy</h1>
        <h1 className='text-page__company'>InSol Group</h1>
        <hr />
        <p>
          <b>InSol Group LLC</b>, registered in Yerevan, Armenia (&quot;we&quot;, &quot;our&quot;,
          or &quot;us&quot;), respects your privacy and is committed to protecting it through this
          Privacy Policy.
        </p>
        <h3>1. Information We Collect</h3>
        <div>
          We may collect and process the following personal data when you visit our website or
          interact with us:
          <ul>
            <li>Name, email address, and any other data submitted via contact forms</li>
            <li>IP address, browser type, device information</li>
            <li>Usage data via analytics tools (e.g., pages visited, time on site)</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </div>
        <h3>2. How We Use Your Information</h3>
        <div>
          We use the collected information to:
          <ul>
            <li>Respond to inquiries submitted via the website</li>
            <li>Analyze website traffic and improve user experience</li>
            <li>Comply with legal obligations</li>
            <li>Prevent fraud and secure our website</li>
          </ul>
        </div>
        <h3>Legal Basis for Processing (GDPR)</h3>
        <div>
          If you are located in the European Economic Area (EEA), we process your personal data
          based on the following legal grounds:
          <ul>
            <li>Your consent</li>
            <li>Performance of a contract</li>
            <li>Legal obligation</li>
            <li>Legitimate interests (e.g., website analytics, communication)</li>
          </ul>
        </div>
        <h3>4. Cookies and Tracking</h3>
        <div>
          We use cookies to:
          <ul>
            <li>Understand user behavior on our site (via services like Google Analytics)</li>
            <li>Improve functionality and performance</li>
            <li>You can disable cookies through your browser settings.</li>
          </ul>
          More information can be found in our Cookies Policy.
        </div>
        <h3>5. Data Sharing</h3>
        <div>
          We do not sell your personal data. We may share it with:
          <ul>
            <li>Hosting and analytics providers under confidentiality agreements</li>
            <li>Legal authorities if required by law</li>
          </ul>
        </div>
        <h3>6. Data Retention</h3>
        <p>
          We retain your personal data only for as long as necessary to fulfill the purposes we
          collected it for, including legal or reporting requirements.
        </p>
        <h3>7. International Transfers</h3>
        <p>
          Your data may be transferred to and processed in countries outside your country of
          residence. Where required, we implement appropriate safeguards under GDPR.
        </p>
        <h3>8. Your Rights</h3>
        <div>
          Depending on your location, you may have the right to:
          <ul>
            <li>Access, update or delete your data</li>
            <li>Withdraw consent at any time</li>
            <li>Lodge a complaint with a data protection authority (EU residents)</li>
          </ul>
          To exercise your rights, contact us at&nbsp;
          <a href='mailto:hello@insolgroup.dev' target='_blank'>
            hello@insolgroup.dev
          </a>
        </div>
        <h3>9. Security</h3>
        <p>
          We implement reasonable administrative, technical, and physical safeguards to protect your
          data.
        </p>
        <h3>10. Changes to This Policy</h3>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page
          with an updated revision date.
        </p>
        <h3>11. Contact Us</h3>
        <p>
          If you have any questions about this Privacy Policy, contact us at:
          <br />
          <a href='mailto:hello@insolgroup.dev' target='_blank'>
            hello@insolgroup.dev
          </a>
          <br />
          InSol Group LLC, Yerevan, Armenia
        </p>
      </section>
      <ContactUs />
    </main>
  )
}
