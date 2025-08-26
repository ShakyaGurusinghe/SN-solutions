const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openSocialLink = (platform) => {
    const links = {
      whatsapp: 'https://wa.me/94764139559',
      facebook: 'https://facebook.com/projecthub',
      instagram: 'https://instagram.com/projecthub'
    };
    window.open(links[platform], '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent mb-4">
              ProjectHub
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted partner for academic success. We help students achieve their 
              project goals with professional guidance, quality solutions, and 24/7 support.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => openSocialLink('whatsapp')}
                className="bg-green-500 hover:bg-green-600 p-3 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                </svg>
              </button>
              <button
                onClick={() => openSocialLink('facebook')}
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              <button
                onClick={() => openSocialLink('instagram')}
                className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 7.929.01 7.112.048 6.295.087 5.76.167 5.282.31c-.486.145-.897.338-1.29.731-.394.394-.586.804-.731 1.29-.143.478-.223 1.013-.262 1.83C3.01 4.929 3 5.396 3 9.017s.01 4.088.048 4.905c.039.817.12 1.352.262 1.83.145.486.338.897.731 1.29.394.394.804.586 1.29.731.478.143 1.013.223 1.83.262.817.039 1.284.048 4.905.048s4.088-.01 4.905-.048c.817-.039 1.352-.12 1.83-.262.486-.145.897-.338 1.29-.731.394-.394.586-.804.731-1.29.143-.478.223-1.013.262-1.83.039-.817.048-1.284.048-4.905s-.01-4.088-.048-4.905c-.039-.817-.12-1.352-.262-1.83-.145-.486-.338-.897-.731-1.29-.394-.394-.804-.586-1.29-.731C19.352.286 18.817.207 18 .168 17.183.129 16.716.12 13.095.12L12.017 0zm0 2.16c3.591 0 4.018.014 5.43.072.31.015.605.065.828.154.361.14.66.326.954.62.294.295.48.593.62.955.089.223.139.518.154.828.058 1.412.072 1.839.072 5.43s-.014 4.018-.072 5.43c-.015.31-.065.605-.154.828a2.678 2.678 0 01-.62.955c-.295.294-.593.48-.955.62-.223.089-.518.139-.828.154-1.412.058-1.839.072-5.43.072s-4.018-.014-5.43-.072c-.31-.015-.605-.065-.828-.154a2.678 2.678 0 01-.955-.62c-.294-.295-.48-.593-.62-.955-.089-.223-.139-.518-.154-.828C2.174 16.052 2.16 15.625 2.16 12.034s.014-4.018.072-5.43c.015-.31.065-.605.154-.828.14-.361.326-.66.62-.954.295-.294.593-.48.955-.62.223-.089.518-.139.828-.154C7.201 2.174 7.628 2.16 11.219 2.16L12.017 2.16zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12.017 15a3 3 0 110-6 3 3 0 010 6zm5.25-7.905a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('packages')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Packages
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Demo Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Services</h3>
            <div className="space-y-2 text-gray-300">
              <div>Web Development</div>
              <div>Mobile Apps</div>
              <div>Desktop Software</div>
              <div>AI/ML Projects</div>
              <div>Database Systems</div>
              <div>Project Documentation</div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 mb-4 md:mb-0">
              © 2025 ProjectHub. All rights reserved.
            </div>
            <div className="flex space-x-6 text-gray-300">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Refund Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;