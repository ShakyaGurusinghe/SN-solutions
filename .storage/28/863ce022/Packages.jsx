import { useState, useEffect } from 'react';

const Packages = () => {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetch('/data/packages.json')
      .then(response => response.json())
      .then(data => setPackages(data.packages))
      .catch(error => console.error('Error loading packages:', error));
  }, []);

  const selectPackage = (packageName, price) => {
    const message = encodeURIComponent(`Hi! I'm interested in the ${packageName} package (${price}). Can you provide more details?`);
    window.open(`https://wa.me/94764139559?text=${message}`, '_blank');
  };

  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Choose Your Package
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the perfect plan that fits your project needs and budget. 
            All packages include expert guidance and quality assurance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                pkg.popular ? 'ring-2 ring-blue-500 scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Special Offer Badge */}
              {pkg.specialOffer && (
                <div className="absolute -top-4 -right-4">
                  <div className="bg-red-500 text-white px-4 py-2 rounded-full text-xs font-bold transform rotate-12">
                    OFFER!
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Package Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
                  <div className="flex items-center justify-center mb-2">
                    {pkg.originalPrice && (
                      <span className="text-lg text-gray-400 line-through mr-2">
                        {pkg.originalPrice}
                      </span>
                    )}
                    <span className="text-3xl font-bold text-blue-600">{pkg.price}</span>
                  </div>
                  <p className="text-gray-600">{pkg.duration}</p>
                  {pkg.specialOffer && (
                    <p className="text-red-600 text-sm font-semibold mt-2">
                      {pkg.offerText}
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => selectPackage(pkg.name, pkg.price)}
                  className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                      : pkg.specialOffer
                      ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                      : 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white'
                  }`}
                >
                  Select Package
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need a custom solution? We&apos;ve got you covered!
          </p>
          <button
            onClick={() => {
              const message = encodeURIComponent("Hi! I need a custom project solution. Can we discuss my requirements?");
              window.open(`https://wa.me/94764139559?text=${message}`, '_blank');
            }}
            className="text-blue-600 hover:text-blue-800 font-semibold underline"
          >
            Contact us for custom pricing
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;