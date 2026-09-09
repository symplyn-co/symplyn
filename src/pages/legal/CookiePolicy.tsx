import LegalLayout from './LegalLayout';

export default function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" updated="July 23, 2026">
      <p>
        This Cookie Policy explains what cookies and similar technologies are, how Symplyn uses them on
        symplyn.in, and how you can control them.
      </p>

      <h2>1. What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device by your browser. They help websites remember
        preferences, understand how visitors use the site, and function correctly. We also use{' '}
        <code>localStorage</code>, a similar browser storage mechanism, for the specific purpose described below.
      </p>

      <h2>2. How We Use Storage on This Site</h2>
      <table className="legal-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Purpose</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>symplyn:visited</td>
            <td>localStorage</td>
            <td>Remembers that you've seen the intro loading animation, so it only plays once.</td>
            <td>Until cleared by you</td>
          </tr>
        </tbody>
      </table>
      <p>
        We do not use third-party advertising or cross-site tracking cookies. If we introduce analytics in the
        future, this policy will be updated to reflect exactly what's collected.
      </p>

      <h2>3. Managing Cookies</h2>
      <p>
        Most browsers let you view, delete, and block cookies and site storage through their settings. Blocking
        the storage described above simply means the intro animation will replay on your next visit -no other
        functionality depends on it.
      </p>

      <h2>4. Changes to This Policy</h2>
      <p>
        We'll update this page if the way we use cookies or local storage changes. Check back periodically for
        the latest version.
      </p>
    </LegalLayout>
  );
}
