
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <img src="https://picsum.photos/1920/1080" alt="Hero Background" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
          Đổi Mới Tương Lai, Cùng Nhau Phát Triển
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Chúng tôi cung cấp các giải pháp công nghệ tiên phong, giúp doanh nghiệp của bạn chuyển đổi số và vươn tới thành công.
        </p>
        <a
          href="#contact"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
        >
          Bắt Đầu Ngay
        </a>
      </div>
    </section>
  );
};

export default Hero;
