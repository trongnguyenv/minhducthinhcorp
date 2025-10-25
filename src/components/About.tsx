
import React from 'react';
import { TITLE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Về Chúng Tôi</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/about/800/600" 
              alt="Our Team" 
              className="rounded-lg shadow-2xl"
            />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold mb-4 text-gray-700">Sứ Mệnh Của {TITLE}</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Tại {TITLE}, sứ mệnh của chúng tôi là trao quyền cho các doanh nghiệp thông qua công nghệ. Chúng tôi tin rằng những giải pháp sáng tạo không chỉ giải quyết các vấn đề hiện tại mà còn mở ra những cơ hội mới cho tương lai.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Với đội ngũ chuyên gia đầy nhiệt huyết và kinh nghiệm, chúng tôi cam kết mang đến những sản phẩm và dịch vụ chất lượng cao, đồng hành cùng khách hàng trên con đường chinh phục những đỉnh cao mới. Chúng tôi không chỉ là nhà cung cấp, mà là đối tác chiến lược của bạn.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
