
import React from 'react';
import { TITLE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-6">
            <a href="#home" className="text-3xl font-bold text-white">
              {TITLE}
            </a>
            <p className="text-gray-400 mt-2">Đổi Mới Tương Lai, Cùng Nhau Phát Triển</p>
        </div>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-facebook-f fa-2x"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-twitter fa-2x"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-linkedin-in fa-2x"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            <i className="fab fa-github fa-2x"></i>
          </a>
        </div>
        <p className="text-gray-500">
          &copy; {new Date().getFullYear()} {TITLE}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
