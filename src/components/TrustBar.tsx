import { motion } from 'motion/react';
import { Palette, Ruler, Wallet, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: Palette,
    title: 'Thiết kế chuẩn gu',
    desc: 'Bản vẽ cá nhân hóa, không mẫu đại trà, phản ánh phong cách riêng của gia chủ.'
  },
  {
    icon: Ruler,
    title: 'Thi công chuẩn thực tế',
    desc: 'Đảm bảo tính khả thi cao, đúng tỷ lệ kiến trúc và chất liệu như ý tưởng.'
  },
  {
    icon: Wallet,
    title: 'Minh bạch ngân sách',
    desc: 'Kiểm soát khối lượng và vật tư chặt chẽ, cam kết không phát sinh ngoài dự kiến.'
  },
  {
    icon: ShieldCheck,
    title: 'Đồng hành dài hạn',
    desc: 'Chính sách bảo hành rõ ràng, hỗ trợ kỹ thuật và giám sát thi công xuyên suốt.'
  }
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b gold-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-luxury-cream text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-colors duration-500">
                  <item.icon size={24} strokeWidth={1.5} />
                </div>
                <h4 className="heading-serif font-bold text-lg text-luxury-green uppercase tracking-wider">
                  {item.title}
                </h4>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
