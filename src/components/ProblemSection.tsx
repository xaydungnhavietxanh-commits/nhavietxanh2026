import { motion } from 'motion/react';
import { AlertTriangle, Clock, TrendingUp, Search, UserX } from 'lucide-react';

const pains = [
  {
    order: '01',
    icon: UserX,
    title: 'Nhà thực tế khác xa bản vẽ',
    desc: 'Thiết kế đẹp trên phối cảnh 3D nhưng khi xây dựng lại mất đi thần thái, sai lệch tỷ lệ và chi tiết phào chỉ.'
  },
  {
    order: '02',
    icon: TrendingUp,
    title: 'Chi phí phát sinh liên tục',
    desc: 'Bóc tách khối lượng thiếu sót, vật tư không rõ ràng khiến ngân sách đội lên hàng tỷ đồng ngoài kiểm soát.'
  },
  {
    order: '03',
    icon: Clock,
    title: 'Thi công chậm tiến độ',
    desc: 'Nhà thầu thiếu năng lực điều phối, kéo dài thời gian thi công gây tốn kém và mệt mỏi cho gia chủ.'
  },
  {
    order: '04',
    icon: AlertTriangle,
    title: 'Không đúng gu đẳng cấp',
    desc: 'Biệt thự quy mô lớn nhưng thiếu sự tinh tế trong ngôn ngữ kiến trúc, không phản ánh được vị thế của chủ nhân.'
  },
  {
    order: '05',
    icon: Search,
    title: 'Không kiểm soát vật liệu',
    desc: 'Khó khăn trong việc kiểm tra chất lượng vật tư thực tế nếu không có đội ngũ giám sát chuyên nghiệp.'
  }
];

export default function ProblemSection() {
  return (
    <section className="bg-luxury-green py-24 relative overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-luxury-gold" />
              <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold">Thấu hiểu lo âu</span>
            </div>
            <h2 className="heading-serif text-4xl md:text-5xl text-white font-medium mb-6 leading-tight">
              Xây biệt thự là quyết định lớn <br />
              <span className="text-luxury-gold italic">Sai lầm có thể trả giá nhiều năm</span>
            </h2>
            <p className="text-gray-300 text-lg font-light leading-relaxed">
              Nhiều gia chủ sở hữu ngân sách lớn nhưng vẫn không có được ngôi nhà ưng ý do lựa chọn sai đơn vị thiết kế hoặc nhà thầu thi công kém chuyên môn.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pains.map((pain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-all duration-500 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-luxury-gold/10 text-luxury-gold rounded-full group-hover:bg-luxury-gold group-hover:text-luxury-green transition-colors">
                  <pain.icon size={28} strokeWidth={1} />
                </div>
                <span className="heading-serif text-4xl text-white/10 font-bold group-hover:text-luxury-gold/20 transition-colors">
                  {pain.order}
                </span>
              </div>
              <h4 className="text-white text-xl font-bold mb-4 tracking-wide group-hover:text-luxury-gold transition-colors">
                {pain.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {pain.desc}
              </p>
            </motion.div>
          ))}

          {/* Call to Action card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-luxury-gold p-8 flex flex-col justify-center items-center text-center group cursor-pointer"
          >
            <h4 className="text-luxury-green text-2xl font-bold mb-4 uppercase tracking-tighter">
              Đừng để tổ ấm <br /> thành gánh nặng
            </h4>
            <p className="text-luxury-green/80 text-sm mb-6 font-medium">
              Kết nối ngay với chuyên gia để nhận tư vấn lộ trình xây dựng chuẩn xác.
            </p>
            <button className="px-6 py-3 border-2 border-luxury-green text-luxury-green font-bold uppercase tracking-widest text-xs hover:bg-luxury-green hover:text-white transition-all">
              Tư vấn miễn phí
            </button>
          </motion.div>
        </div>
        
        <div className="mt-20 pt-16 border-t border-white/10 text-center">
          <p className="text-white text-2xl heading-serif italic font-light">
            "Vì vậy, điều gia chủ cần không chỉ là một nhà thầu — Mà là một đơn vị đủ chuyên môn để biến kỳ vọng thành công trình thực tế đúng chuẩn."
          </p>
        </div>
      </div>
    </section>
  );
}
