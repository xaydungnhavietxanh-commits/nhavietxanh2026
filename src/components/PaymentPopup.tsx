import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, CheckCircle2, QrCode, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

interface PaymentPopupProps {
  isOpen: boolean;
  onClose: () => void;
  leadData: {
    name: string;
    phone: string;
  };
}

export default function PaymentPopup({ isOpen, onClose, leadData }: PaymentPopupProps) {
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  
  const amount = "500.000";
  const accountNo = "0765415980";
  const bankBin = "970454"; // BIN của BVBank (Timo)
  const bankName = "Timo (BVBank)";
  const accountHolder = "VO VAN NGOC HAI";
  const date = new Date().toLocaleDateString('vi-VN');
  const memo = `${leadData.phone} ${leadData.name} ${date}`;

  const qrUrl = `https://img.vietqr.io/image/${bankBin}-${accountNo}-compact2.jpg?amount=500000&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(accountHolder)}`;

  // Polling logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && !confirmed && leadData.phone) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/check-payment-status?phone=${leadData.phone}`);
          const data = await res.json();
          // Nếu trạng thái trong Google Sheet chuyển thành "Đã cọc thiết kế"
          if (data.status === "Đã cọc thiết kế") {
            setConfirmed(true);
            clearInterval(interval);
          }
        } catch (error) {
          console.error("Polling error:", error);
        }
      }, 5000); // Kiểm tra mỗi 5 giây
    }
    return () => clearInterval(interval);
  }, [isOpen, confirmed, leadData.phone]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-green/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-lg shadow-2xl rounded-sm overflow-hidden"
          >
            {/* Header Accent */}
            <div className="h-2 bg-luxury-gold w-full" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-luxury-green transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-8 md:p-10">
              {!confirmed ? (
                <>
                  <div className="text-center mb-8">
                <div className="w-16 h-16 bg-luxury-cream text-luxury-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="heading-serif text-2xl text-luxury-green font-bold mb-2 uppercase tracking-wide">
                  Đăng ký thành công!
                </h3>
                <p className="text-gray-500 text-sm italic">
                  Để ưu tiên lịch khảo sát & lên phương án sơ bộ, gia chủ có thể thực hiện đặt cọc thiết kế.
                </p>
              </div>

              <div className="bg-luxury-cream/50 border gold-border p-6 rounded-sm mb-8">
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-white p-6 shadow-md border border-gray-100 mb-4 rounded-sm">
                    <img 
                      src={qrUrl} 
                      alt="QR Thanh Toán" 
                      className="w-64 h-64 md:w-72 md:h-72 object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-luxury-green font-bold uppercase tracking-widest text-xs">
                    <QrCode size={18} className="text-luxury-gold" />
                    Quét mã để đặt cọc nhanh
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-luxury-gold/20">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Số tiền đặt cọc</span>
                    <span className="text-luxury-gold font-bold text-lg">{amount} VNĐ</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Ngân hàng</span>
                      <span className="block text-xs font-bold text-luxury-green">{bankName}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Chủ tài khoản</span>
                      <span className="block text-xs font-bold text-luxury-green">{accountHolder}</span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Số tài khoản</span>
                    <div className="flex items-center justify-between bg-white p-2 border border-gray-100">
                      <span className="font-mono text-sm font-bold text-luxury-green">{accountNo}</span>
                      <button 
                        onClick={() => handleCopy(accountNo)}
                        className="text-luxury-gold hover:text-luxury-green transition-colors"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Nội dung chuyển khoản</span>
                    <div className="flex items-center justify-between bg-white p-2 border border-gray-100">
                      <span className="text-xs font-bold text-luxury-green break-all uppercase">{memo}</span>
                      <button 
                        onClick={() => handleCopy(memo)}
                        className="text-luxury-gold hover:text-luxury-green transition-colors"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

                  <div className="flex flex-col gap-3">
                    <div className="w-full py-4 bg-luxury-green/10 border border-luxury-green/20 text-luxury-green font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-3">
                      <Loader2 size={16} className="animate-spin text-luxury-gold" />
                      Đang chờ hệ thống xác nhận thanh toán...
                    </div>
                    <p className="text-[9px] text-gray-400 text-center italic">
                      Hệ thống tự động nhận diện sau khi gia chủ chuyển khoản thành công.
                    </p>
                    <button onClick={onClose} className="w-full py-2 text-gray-400 font-bold uppercase tracking-widest text-[10px] hover:text-luxury-green transition-colors mt-2">Bỏ qua lúc này</button>
                  </div>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="heading-serif text-3xl text-luxury-green font-bold mb-4 uppercase tracking-tighter">
                    Cảm ơn gia chủ!
                  </h3>
                  <p className="text-gray-600 mb-8 leading-relaxed px-4">
                    Hệ thống đã ghi nhận yêu cầu đặt cọc của quý khách. <br />
                    Kiến trúc sư <span className="text-luxury-gold font-bold">Võ Văn Ngọc Hải</span> sẽ liên hệ trực tiếp trong 15-30 phút tới để trao đổi chi tiết về lịch khảo sát thực tế.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-10 py-4 bg-luxury-green text-white font-bold uppercase tracking-widest text-xs hover:bg-luxury-gold transition-colors"
                  >
                    ĐÓNG CỬA SỔ
                  </button>
                </motion.div>
              )}
            </div>
            
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-luxury-green text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl z-[110]"
              >
                Đã sao chép!
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
