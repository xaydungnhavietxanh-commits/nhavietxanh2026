import { motion } from 'motion/react';
import { Target, Users, LayoutDashboard, Calculator, CalendarCheck, SearchCheck, BadgeCheck } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const usps = [
  {
    icon: Target,
    title: 'Thiết kế cá nhân hóa',
    desc: 'Bản thiết kế được nghiên cứu dựa trên gu thẩm mỹ, phong thủy và thói quen sinh hoạt của gia chủ.'
  },
  {
    icon: LayoutDashboard,
    title: 'Chuyên sâu Tân cổ điển',
    desc: 'Am hiểu sâu sắc về tỷ lệ kiến trúc, chi tiết phào chỉ và tinh thần Luxury đúng chuẩn.'
  },
  {
    icon: Users,
    title: 'Đồng bộ Thiết kế - Thi công',
    desc: 'Giảm thiểu rủi ro thi công lệch bản vẽ, đảm bảo công trình hoàn thiện đúng 99% phối cảnh.'
  },
  {
    icon: Calculator,
    title: 'Minh bạch ngân sách',
    desc: 'Dự toán báo giá chi tiết từng hạng mục, vật liệu cụ thể, hạn chế tối đa phát sinh.'
  },
  {
    icon: CalendarCheck,
    title: 'Cam kết tiến độ',
    desc: 'Quy trình quản lý thi công chặt chẽ, báo cáo tiến độ định kỳ thông qua ứng dụng giám sát.'
  },
  {
    icon: SearchCheck,
    title: 'Kiểm soát chất lượng',
    desc: 'Kiểm soát vật liệu đầu vào và quy trình xây dựng theo tiêu chuẩn ISO khắt khe.'
  },
  {
    icon: BadgeCheck,
    title: 'Bảo hành rõ ràng',
    desc: 'Chính sách bảo hành kết cấu 10 năm, đồng hành trọn đời cùng gia chủ trong quá trình sử dụng.'
  }
];

export default function USPSection() {
  return (
    <section className="bg-luxury-cream py-24 relative overflow-hidden" id="USP">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Tại sao chọn chúng tôi</span>
            <h2 className="heading-serif text-4xl md:text-5xl text-luxury-green font-medium mb-6">
              Giá trị khác biệt từ <span className="text-luxury-gold italic">Nhà Việt Xanh</span>
            </h2>
            <div className="w-20 h-[1px] bg-luxury-gold mx-auto mb-6" />
            <p className="text-gray-600 font-light leading-relaxed">
              Chúng tôi không đơn thuần thiết kế một căn biệt thự. Chúng tôi kiến tạo không gian sống có giá trị lâu dài — chuẩn thẩm mỹ, tối ưu công năng và tính bền vững thực tế.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "p-8 border gold-border hover:shadow-xl transition-all duration-500 bg-white group",
                index === usps.length - 1 ? "lg:col-span-1" : ""
              )}
            >
              <div className="w-12 h-12 bg-luxury-green flex items-center justify-center text-luxury-gold mb-6 group-hover:scale-110 transition-transform">
                <usp.icon size={24} strokeWidth={1.5} />
              </div>
              <h4 className="heading-serif text-xl font-bold text-luxury-green mb-4 group-hover:text-luxury-gold transition-colors">
                {usp.title}
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                {usp.desc}
              </p>
            </motion.div>
          ))}
          
          {/* Custom CTA box for the grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="p-8 border-2 border-luxury-gold bg-luxury-green flex flex-col justify-center items-center text-center group"
          >
            <p className="text-white text-sm mb-4 font-bold uppercase tracking-widest leading-tight">
              Sẵn sàng xây đắp <br /> tổ ấm cùng bạn
            </p>
            <button className="w-full py-3 bg-luxury-gold text-luxury-green font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors">
              Đặt lịch tư vấn ngay
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
