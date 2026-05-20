import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { cn } from '@/src/lib/utils';
import PaymentPopup from './PaymentPopup';

export default function Hero() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    service: 'Xây mới biệt thự'
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        // Show payment popup after a short delay
        setTimeout(() => {
          setShowPopup(true);
        }, 800);
      }
    } catch (error) {
      console.error('Error submitting lead:', error);
      alert('Có lỗi xảy ra, vui lòng thử lại sau hoặc gọi trực tiếp Hotline.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000")',
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-luxury-green/90 via-luxury-green/60 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-[1px] bg-luxury-gold" />
                <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold">
                  Nhà Việt Xanh Architecture
                </span>
              </div>
              
              <h1 className="heading-serif text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-[1.1] mb-6">
                Kiến tạo biệt thự <br />
                <span className="text-luxury-gold italic">tân cổ điển</span> đẳng cấp
              </h1>
              
              <p className="text-gray-200 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
                Chuẩn Gu Thượng Lưu – Thiết kế Cá nhân hóa – Thi công Chuẩn Thực tế. 
                Đồng hành cùng gia chủ kiến tạo không gian sống bền vững và sang trọng.
              </p>

              {/* Quick USPs */}
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {[
                  'Thiết kế cá nhân hóa theo gu',
                  'Thi công đúng bản vẽ & vật liệu',
                  'Minh bạch ngân sách & tiến độ',
                  'Hỗ trợ phong thủy chuyên sâu'
                ].map((usp) => (
                  <div key={usp} className="flex items-center gap-3 text-white/90 text-sm">
                    <CheckCircle2 size={18} className="text-luxury-gold shrink-0" />
                    <span>{usp}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-luxury-gold text-luxury-green font-bold uppercase tracking-widest text-xs flex items-center gap-2 group"
                >
                  Nhận tư vấn miễn phí
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-white/50 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-luxury-green transition-all"
                >
                  Xem mẫu biệt thự đẹp
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white p-8 md:p-10 shadow-2xl rounded-sm relative overflow-hidden"
            >
              {/* Form Gold Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-luxury-gold" />
              
              <div className="mb-8">
                <h3 className="heading-serif text-2xl text-luxury-green font-bold mb-2">
                  Đăng ký tư vấn
                </h3>
                <p className="text-gray-500 text-sm">
                  Kiến trúc sư sẽ liên hệ lại trong 15 phút.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">
                    Họ và tên gia chủ
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nguyễn Văn A" 
                    className="w-full bg-gray-50 border border-gray-200 p-3 outline-none focus:border-luxury-gold transition-colors text-luxury-green"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">
                    Số điện thoại
                  </label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="09xx xxx xxx" 
                    className="w-full bg-gray-50 border border-gray-200 p-3 outline-none focus:border-luxury-gold transition-colors text-luxury-green"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">
                      Khu vực xây dựng
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      placeholder="VD: TP.HCM" 
                      className="w-full bg-gray-50 border border-gray-200 p-3 outline-none focus:border-luxury-gold transition-colors text-luxury-green"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">
                      Nhu cầu
                    </label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 p-3 outline-none focus:border-luxury-gold transition-colors text-luxury-green appearance-none"
                    >
                      <option>Xây mới biệt thự</option>
                      <option>Cải tạo biệt thự</option>
                      <option>Thiết kế kiến trúc</option>
                      <option>Thi công trọn gói</option>
                    </select>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading || success}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "w-full py-4 font-bold uppercase tracking-widest text-xs mt-4 shadow-xl flex items-center justify-center gap-2",
                    success 
                      ? "bg-green-600 text-white" 
                      : "bg-luxury-green text-white shadow-luxury-green/20"
                  )}
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : success ? (
                    "Đã gửi thông tin thành công!"
                  ) : (
                    "Kết nối ngay với kiến trúc sư"
                  )}
                </motion.button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-gray-400 uppercase tracking-tighter">
                  <span className="text-luxury-green font-bold">500+</span> Gia chủ đã tin chọn
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
      </motion.div>

      <PaymentPopup 
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        leadData={formData}
      />
    </section>
  );
}
