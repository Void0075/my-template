import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">About Me</h2>
          <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
            <p>This is a basic about page for the template website.</p>
            <p>Here you could describe the site's purpose, creator info, or anything else relevant.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
