import React from 'react';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-emerald-100">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold serif-font text-white mb-4">واحة تييوت</h3>
            <p className="text-emerald-200 leading-relaxed max-w-xs">
              استمتع بأشهى المأكولات المغربية التقليدية في قلب الطبيعة الخلابة. تجربة لا تُنسى بين أشجار النخيل والهدوء.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <MapPin size={18} />
                <span>دوار تييوت، تارودانت، المغرب</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <span dir="ltr">+212 699 299 877</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <span>itsjaafar1@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">ساعات العمل</h4>
            <ul className="space-y-2 text-emerald-200">
              <li className="flex justify-between max-w-[200px]">
                <span>الإثنين - الجمعة:</span>
                <span>10:00 - 22:00</span>
              </li>
              <li className="flex justify-between max-w-[200px]">
                <span>السبت - الأحد:</span>
                <span>09:00 - 23:00</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram /></a>
            </div>
          </div>

        </div>
        <div className="mt-8 pt-8 border-t border-emerald-800 text-center text-sm">
          <p>© {new Date().getFullYear()} مطعم واحة تييوت. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}