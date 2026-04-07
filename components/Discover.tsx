
import React from 'react';

const Discover: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold mb-4">Learn More (Embedded Video)</h2>
        <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-200">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/S263R6V3GzU"
            title="Healthy Green Diet Tips"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <p className="mt-4 text-slate-500 text-sm italic">Video provided by external nutrition database.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold mb-4">Nearby Organic Markets (Map)</h2>
        <div className="h-64 rounded-2xl overflow-hidden border border-slate-200 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1611111111111"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">Location: San Francisco, CA (Mocked)</span>
          <button className="text-sm font-bold text-emerald-600 underline">Refresh GPS</button>
        </div>
      </div>

      <div className="bg-emerald-900 text-white rounded-3xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Need a Custom Plan?</h2>
          <p className="text-emerald-100 mb-6 max-w-md">Our AI nutritionists can craft a perfect green diet based on your unique body metrics.</p>
          <button className="px-8 py-3 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
            Get Started
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-700/30 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
      </div>
    </div>
  );
};

export default Discover;
