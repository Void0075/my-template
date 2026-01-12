import React from 'react';

export default function CookiePolicyPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">Cookie Policy</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-8 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">1. What Are Cookies</h2>
              <p className="mb-2">Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners. Cookies allow websites to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Remember your preferences and settings</li>
                <li>Maintain your login session</li>
                <li>Analyze how you use the website</li>
                <li>Improve website functionality and user experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">2. Types of Cookies We Use</h2>
              <p className="mb-2">We use the following types of cookies:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li><strong>Authentication Cookies:</strong> Keep you logged in during your session</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                <li><strong>Functional Cookies:</strong> Enable enhanced functionality and personalization</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">3. Essential Cookies</h2>
              <p className="mb-2">These cookies are strictly necessary for the website to function. They include:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Session management cookies that maintain your login state</li>
                <li>Security cookies that protect against unauthorized access</li>
                <li>Load balancing cookies that distribute traffic across servers</li>
                <li>These cookies cannot be disabled as they are essential for service delivery</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">4. Authentication and Session Cookies</h2>
              <p className="mb-2">We use authentication cookies to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Keep you logged in while browsing the website</li>
                <li>Remember your authentication token securely</li>
                <li>Prevent unauthorized access to your account</li>
                <li>Maintain your session across page navigations</li>
                <li>These cookies expire when you log out or after a period of inactivity</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">5. Preference and Settings Cookies</h2>
              <p className="mb-2">These cookies remember your preferences, including:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Your theme preference (light/dark mode)</li>
                <li>Language and regional settings</li>
                <li>Display preferences and layout choices</li>
                <li>Notification preferences</li>
                <li>These cookies enhance your user experience by remembering your choices</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">6. Analytics and Performance Cookies</h2>
              <p className="mb-2">We use analytics cookies to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Understand how visitors interact with our website</li>
                <li>Track page views and user navigation patterns</li>
                <li>Identify popular features and areas for improvement</li>
                <li>Measure website performance and loading times</li>
                <li>These cookies help us improve our services and user experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">7. Third-Party Cookies</h2>
              <p className="mb-2">Some cookies are set by third-party services we use. These may include:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Analytics service providers (if applicable)</li>
                <li>Social media platforms for sharing features</li>
                <li>Content delivery networks for faster loading</li>
                <li>Third-party cookies are subject to their respective privacy policies</li>
                <li>We do not control these cookies and recommend reviewing third-party policies</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">8. Cookie Duration</h2>
              <p className="mb-2">Cookies we use have different lifespans:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Session Cookies:</strong> Temporary cookies deleted when you close your browser</li>
                <li><strong>Persistent Cookies:</strong> Remain on your device for a set period or until deleted</li>
                <li>Authentication cookies typically last for the duration of your session</li>
                <li>Preference cookies may persist for up to 1 year</li>
                <li>Analytics cookies may persist for up to 2 years</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">9. Managing Your Cookie Preferences</h2>
              <p className="mb-2">You can control and manage cookies in several ways:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Browser settings allow you to block or delete cookies</li>
                <li>You can set your browser to notify you before accepting cookies</li>
                <li>Most browsers provide options to delete cookies on browser close</li>
                <li>Note: Disabling essential cookies may affect website functionality</li>
                <li>You can manage preferences through your account settings where available</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">10. Updates to This Cookie Policy</h2>
              <p className="mb-2">We may update this Cookie Policy from time to time to reflect:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Changes in our cookie usage practices</li>
                <li>New features or services that use cookies</li>
                <li>Legal or regulatory requirements</li>
                <li>We will notify you of significant changes via email or website notice</li>
                <li>The "Last updated" date will reflect the most recent changes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Contact Us</h2>
              <p className="mb-2">If you have questions about our use of cookies, please contact us at:</p>
              <p className="font-medium">Email: privacy@company.com</p>
              <p className="font-medium">Address: [Your Company Address]</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
