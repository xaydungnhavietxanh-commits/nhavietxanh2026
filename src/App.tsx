/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProblemSection from './components/ProblemSection';
import USPSection from './components/USPSection';
import FloatingElements from './components/FloatingElements';

export default function App() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <ProblemSection />
      <USPSection />
      
      {/* Portfolio & Process sections will be added in Part 2 */}
      <section className="py-20 text-center bg-white border-t gold-border">
        <h3 className="heading-serif text-3xl text-luxury-green mb-4">Các giai đoạn tiếp theo đang được hoàn thiện...</h3>
        <p className="text-gray-500 max-w-xl mx-auto px-6">
          Phần 2 sẽ sớm cập nhật Portfolio dự án, Quy trình thi công 7 bước, 
          Bảo đảm & Bảo hành, cùng hệ thống FAQ chuyên sâu.
        </p>
      </section>

      <footer className="bg-luxury-green py-12 text-center border-t border-white/10">
        <div className="flex flex-col items-center gap-4">
          <span className="heading-serif text-2xl font-bold text-white tracking-widest uppercase">
            Nhà Việt Xanh
          </span>
          <p className="text-gray-400 text-sm max-w-md">
            Chuyên thiết kế & thi công biệt thự Tân cổ điển cao cấp. <br />
            Mang đến không gian sống đẳng cấp và bền vững cho mọi gia đình.
          </p>
          <div className="text-luxury-gold font-bold mt-4 tracking-widest text-xs uppercase">
            © 2026 Nhà Việt Xanh. All rights reserved.
          </div>
        </div>
      </footer>

      <FloatingElements />
    </main>
  );
}
