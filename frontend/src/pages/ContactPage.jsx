import React from 'react';

export default function ContactPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">Contact</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">You can reach me using this form (not functional in this template):</p>
          
          <form className="space-y-4 mb-8">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-900 dark:text-gray-100">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium mb-1 text-gray-900 dark:text-gray-100">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-900 dark:text-gray-100">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Your message"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm font-medium bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 dark:focus:ring-gray-500"
            >
              Send
            </button>
          </form>

          <div className="mt-8">
            <h3 className="text-2xl font-semibold mb-4 text-center text-gray-900 dark:text-gray-100">Find us here:</h3>
            <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.985889902362!2d144.9631578159047!3d-37.812563979751996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f13f32bf%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1642751333976!5m2!1sen!2sus"
                width="100%"
                height="240"
                allowFullScreen=""
                loading="lazy"
                className="border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}