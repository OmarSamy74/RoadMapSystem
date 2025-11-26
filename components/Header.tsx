import React from 'react';

interface HeaderProps {
  currentPage?: 'home' | 'manual';
  onNavigate?: (page: 'home' | 'manual') => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage = 'home', onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-t-lg border-b-4 border-red-600 p-6 mb-6">
      <div className="flex flex-col items-center gap-4 text-center">
        
        {/* Logo Section */}
        <div className="w-full flex justify-center">
          <img 
            src="/New_2-removebg-preview.png" 
            alt="Sam & PATA STATS Logos" 
            className="h-24 md:h-32 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">
            {currentPage === 'home' ? 'خارطة طريق المشروع' : 'دليل المستخدم'}
          </h1>
          <p className="text-gray-500 text-sm">
            {currentPage === 'home' 
              ? 'اضغط على أي خانة للتعديل • اضغط على الحالة لتغييرها'
              : 'دليل شامل لاستخدام نظام Sam Tagging System'
            }
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => onNavigate?.('home')}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-semibold ${
              currentPage === 'home'
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <i className="fas fa-home mr-2"></i>
            الرئيسية
          </button>
          <button
            onClick={() => onNavigate?.('manual')}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-semibold ${
              currentPage === 'manual'
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <i className="fas fa-book mr-2"></i>
            دليل المستخدم
          </button>
        </div>

      </div>
    </div>
  );
};

export default Header;