import React from 'react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">Terms of Service</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-8 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">1. Acceptance of Terms</h2>
              <p className="mb-2">By accessing and using this website and service, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms of Service, you must not use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">2. User Accounts and Registration</h2>
              <p className="mb-2">To access certain features, you must register for an account. You agree to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and update your account information to keep it accurate</li>
                <li>Maintain the security of your password and account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
                <li>You must be at least 13 years old to create an account</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">3. Acceptable Use Policy</h2>
              <p className="mb-2">You agree not to use the service to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe upon the rights of others</li>
                <li>Transmit harmful, offensive, or illegal content</li>
                <li>Attempt to gain unauthorized access to systems or accounts</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Use automated systems to access the service without permission</li>
                <li>Impersonate any person or entity</li>
                <li>Collect or harvest information about other users</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">4. Intellectual Property Rights</h2>
              <p className="mb-2">The service and its original content, features, and functionality are owned by us and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You agree not to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Reproduce, distribute, or create derivative works without permission</li>
                <li>Use our trademarks, logos, or branding without authorization</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Remove any copyright or proprietary notices</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">5. User Content and Conduct</h2>
              <p className="mb-2">You retain ownership of content you submit, but grant us a license to use it. You agree that:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>You own or have the right to submit the content</li>
                <li>Your content does not violate any third-party rights</li>
                <li>We may use, modify, and display your content to provide the service</li>
                <li>We reserve the right to remove content that violates these terms</li>
                <li>You are solely responsible for your content and its consequences</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">6. Service Availability and Modifications</h2>
              <p className="mb-2">We reserve the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Modify or discontinue the service at any time with or without notice</li>
                <li>Perform maintenance that may temporarily interrupt service</li>
                <li>Update features, functionality, or content at our discretion</li>
                <li>Limit access to certain features based on account type</li>
                <li>We are not liable for any loss resulting from service modifications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">7. Termination</h2>
              <p className="mb-2">We may terminate or suspend your account immediately, without prior notice, for:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Violation of these Terms of Service</li>
                <li>Fraudulent, abusive, or illegal activity</li>
                <li>Extended periods of account inactivity</li>
                <li>At your request, you may delete your account at any time</li>
                <li>Upon termination, your right to use the service ceases immediately</li>
                <li>We may delete your account data after termination</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">8. Disclaimers and Limitation of Liability</h2>
              <p className="mb-2">The service is provided "as is" and "as available" without warranties of any kind. We disclaim:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>All warranties, express or implied, including merchantability and fitness</li>
                <li>Warranties regarding accuracy, reliability, or availability</li>
                <li>Liability for any indirect, incidental, or consequential damages</li>
                <li>Liability for loss of data, profits, or business opportunities</li>
                <li>Our total liability shall not exceed the amount you paid in the past 12 months</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">9. Indemnification</h2>
              <p className="mb-2">You agree to indemnify and hold harmless our company, officers, employees, and agents from:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Any claims, damages, or expenses arising from your use of the service</li>
                <li>Your violation of these Terms of Service</li>
                <li>Your violation of any rights of another party</li>
                <li>Any content you submit or transmit through the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">10. Governing Law and Dispute Resolution</h2>
              <p className="mb-2">These Terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be resolved through:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Good faith negotiation between the parties</li>
                <li>Mediation if negotiation fails</li>
                <li>Binding arbitration in accordance with applicable rules</li>
                <li>Jurisdiction shall be in the courts of [Your Jurisdiction]</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Contact Information</h2>
              <p className="mb-2">For questions about these Terms of Service, please contact us at:</p>
              <p className="font-medium">Email: legal@company.com</p>
              <p className="font-medium">Address: [Your Company Address]</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
