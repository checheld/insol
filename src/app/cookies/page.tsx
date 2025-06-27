import ContactUs from '@/components/sections/main/ContactUs'

export default function CookiesPage() {
  return (
    <main className='text-page small'>
      <section className='text-page__container'>
        <h1 className='text-page__name'>Cookies policy</h1>
        <h1 className='text-page__company'>InSol Group</h1>
        <hr />
        <h3>1. What Are Cookies</h3>
        <p>
          Cookies are small text files stored on your device to help websites function and collect
          analytics data.
        </p>
        <h3>2. Types of Cookies We Use</h3>
        <div>
          <ul>
            <li>
              <b>Essential cookies</b>: For core website functionality
            </li>
            <li>
              <b>Analytics cookies</b>: To understand how visitors interact with the site (e.g., via
              Google Analytics)
            </li>
            <li>
              <b>Functional cookies</b>: To remember user preferences
            </li>
          </ul>
        </div>
        <h3>3. Managing Cookies</h3>
        <p>
          You can disable cookies in your browser settings. Some functions may not work properly if
          you do.
        </p>
        <h3>4. Consent</h3>
        <p>
          By continuing to use our site, you consent to the use of cookies unless disabled in
          settings.
        </p>
        <h3>5. Contact</h3>
        <p>
          For questions:&nbsp;
          <a href='mailto:hello@insolgroup.dev' target='_blank'>
            hello@insolgroup.dev
          </a>
        </p>
      </section>
      <ContactUs />
    </main>
  )
}
