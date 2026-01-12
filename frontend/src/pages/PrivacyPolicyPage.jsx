import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">Privacy Policy</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-8 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">1. Information We Collect</h2>
              <p className="mb-2">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Personal identification information (name, email address, username)</li>
                <li>Account credentials and authentication data</li>
                <li>Profile information and preferences</li>
                <li>Communication data when you contact us</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">2. How We Use Your Information</h2>
              <p className="mb-2">We use the collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>To provide, maintain, and improve our services</li>
                <li>To authenticate and manage user accounts</li>
                <li>To communicate with you about your account and our services</li>
                <li>To send administrative information and updates</li>
                <li>To detect, prevent, and address technical issues</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">3. Data Storage and Security</h2>
              <p className="mb-2">We implement appropriate security measures to protect your personal information:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>All passwords are encrypted using industry-standard hashing algorithms</li>
                <li>Data is stored on secure servers with restricted access</li>
                <li>We use SSL/TLS encryption for data transmission</li>
                <li>Regular security audits and updates are performed</li>
                <li>Access to personal data is limited to authorized personnel only</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">4. Information Sharing and Disclosure</h2>
              <p className="mb-2">We do not sell, trade, or rent your personal information. We may share information only in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations or court orders</li>
                <li>To protect our rights, property, or safety</li>
                <li>With service providers who assist in operating our platform (under strict confidentiality agreements)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">5. Your Rights and Choices</h2>
              <p className="mb-2">You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Right to access your personal data</li>
                <li>Right to correct inaccurate or incomplete information</li>
                <li>Right to request deletion of your account and data</li>
                <li>Right to object to processing of your personal data</li>
                <li>Right to data portability</li>
                <li>Right to withdraw consent at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">6. Cookies and Tracking Technologies</h2>
              <p className="mb-2">We use cookies and similar tracking technologies to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Maintain your login session</li>
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Improve user experience and functionality</li>
              </ul>
              <p className="mt-2">For more details, please see our Cookie Policy.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">7. Data Retention</h2>
              <p className="mb-2">We retain your personal information for as long as necessary to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Fulfill the purposes outlined in this policy</li>
                <li>Comply with legal obligations</li>
                <li>Resolve disputes and enforce agreements</li>
                <li>Upon account deletion, data is removed within 30 days</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">8. Children's Privacy</h2>
              <p className="mb-2">Our services are not intended for individuals under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it promptly.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">9. International Data Transfers</h2>
              <p className="mb-2">Your information may be transferred to and processed in countries other than your country of residence. We ensure that appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">10. Changes to This Policy</h2>
              <p className="mb-2">We may update this Privacy Policy from time to time. We will notify you of any material changes by:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Posting the new policy on this page</li>
                <li>Updating the "Last updated" date</li>
                <li>Sending an email notification for significant changes</li>
                <li>Your continued use of our services after changes constitutes acceptance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Contact Us</h2>
              <p className="mb-2">If you have questions about this Privacy Policy, please contact us at:</p>
              <p className="font-medium">Email: privacy@company.com</p>
              <p className="font-medium">Address: [Your Company Address]</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
