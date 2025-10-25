
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Liên Hệ Với Chúng Tôi</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Có câu hỏi hoặc muốn bắt đầu một dự án? Hãy gửi tin nhắn cho chúng tôi!
          </p>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 bg-gray-50 p-8 rounded-lg shadow-lg">
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Tên của bạn</label>
                <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Nội dung</label>
                <textarea id="message" name="message" rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300">
                Gửi Tin Nhắn
              </button>
            </form>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <div className="flex items-start space-x-4">
                <div className="text-blue-600 pt-1"><i className="fas fa-map-marker-alt fa-2x"></i></div>
                <div>
                    <h3 className="text-xl font-semibold">Địa chỉ</h3>
                    <p className="text-gray-600">17 Cẩm Nam 5, Hòa Xuân, Tp.Đà Nẵng</p>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <div className="text-blue-600 pt-1"><i className="fas fa-envelope fa-2x"></i></div>
                <div>
                    <h3 className="text-xl font-semibold">Email</h3>
                    <p className="text-gray-600">lienhe@techcorp.com</p>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <div className="text-blue-600 pt-1"><i className="fas fa-phone-alt fa-2x"></i></div>
                <div>
                    <h3 className="text-xl font-semibold">Điện thoại</h3>
                    <p className="text-gray-600">(+84) 28 3456 7890</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
