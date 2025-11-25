import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Star, Map, Calendar, ArrowLeft, Utensils, Clock, Upload, Phone, Mail } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import AiConcierge from './components/AiConcierge';
import { MenuItem, ReservationData } from './types';

// --- Mock Data ---
const MENU_ITEMS: MenuItem[] = [
  { id: 1, name: 'طاجين اللحم بالبرقوق', description: 'لحم عجل طري مطهو ببطء مع البرقوق واللوز المحمص', price: 85, category: 'main', image: 'https://picsum.photos/id/292/400/300' },
  { id: 2, name: 'كسكس ملكي', description: 'سميد ناعم مع سبع خضار ولحم الضأن', price: 90, category: 'main', image: 'https://picsum.photos/id/493/400/300' },
  { id: 3, name: 'سلطة مغربية', description: 'طماطم، بصل، وفلفل مشوي بزيت الزيتون', price: 35, category: 'starter', image: 'https://picsum.photos/id/365/400/300' },
  { id: 4, name: 'شاي بالنعناع', description: 'شاي أخضر أصيل بالنعناع الطازج', price: 15, category: 'drink', image: 'https://picsum.photos/id/425/400/300' },
  { id: 5, name: 'كعب الغزال', description: 'حلوى تقليدية محشوة بعجينة اللوز', price: 10, category: 'dessert', image: 'https://picsum.photos/id/431/400/300' },
];

// --- Pages ---

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/106/1920/1080" 
            alt="Oasis Landscape" 
            className="w-full h-full object-cover filter brightness-[0.6]"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 serif-font drop-shadow-lg">
            مطعم واحة تييوت
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
            حيث يلتقي سحر الطبيعة بعبق التقاليد المغربية الأصيلة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservation">
              <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                <Calendar size={20} />
                احجز طاولتك
              </button>
            </Link>
            <Link to="/menu">
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-full font-bold transition-all flex items-center justify-center gap-2">
                <Utensils size={20} />
                تصفح القائمة
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-6 rounded-2xl bg-stone-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Map size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">موقع ساحر</h3>
              <p className="text-gray-600">تقع في قلب واحة تييوت الخلابة، وتوفر إطلالات بانورامية لا مثيل لها.</p>
            </div>
            <div className="p-6 rounded-2xl bg-stone-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Utensils size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">مطبخ أصيل</h3>
              <p className="text-gray-600">أطباق محضرة بعناية باستخدام وصفات متوارثة ومكونات محلية طازجة.</p>
            </div>
            <div className="p-6 rounded-2xl bg-stone-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">خدمة متميزة</h3>
              <p className="text-gray-600">طاقم عمل ودود ومحترف يسهر على راحتكم وتلبية جميع طلباتكم.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function MenuPage() {
  const categories = [
    { id: 'main', label: 'الأطباق الرئيسية' },
    { id: 'starter', label: 'المقبلات' },
    { id: 'dessert', label: 'التحلية' },
    { id: 'drink', label: 'المشروبات' },
  ];
  const [activeCat, setActiveCat] = useState('main');

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-emerald-900 serif-font mb-4">قائمة الطعام</h1>
        <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCat(cat.id)}
            className={`px-6 py-2 rounded-full text-lg transition-all ${
              activeCat === cat.id
                ? 'bg-emerald-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-500'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MENU_ITEMS.filter(item => item.category === activeCat).map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
            <div className="h-56 overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-0 right-0 bg-emerald-600 text-white px-4 py-2 rounded-tl-xl font-bold">
                {item.price} د.م
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReservationPage() {
  const [form, setForm] = useState<ReservationData>({ name: '', phone: '', people: 2, date: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local preview
      const url = URL.createObjectURL(file);
      setPreviewImage(url);
      // In a real app, we'd upload this here or on submit
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSuccess(true);
    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full border-t-4 border-emerald-500">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar size={40} />
          </div>
          <h2 className="text-2xl font-bold text-emerald-900 mb-2">تم استلام طلبك!</h2>
          <p className="text-gray-600 mb-6">شكراً لك {form.name}، سنتصل بك قريباً لتأكيد الحجز.</p>
          <Link to="/">
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              العودة للرئيسية
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-4 max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-emerald-900 p-8 text-center text-white">
          <h1 className="text-3xl font-bold serif-font mb-2">حجز طاولة</h1>
          <p className="text-emerald-200">املأ الاستمارة لتأمين مكانك في الواحة</p>
        </div>
        
        <form onSubmit={submit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
              <input 
                required 
                value={form.name} 
                onChange={e => setForm({ ...form, name: e.target.value })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                placeholder="مثال: محمد العلوي"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
              <input 
                required 
                type="tel"
                value={form.phone} 
                onChange={e => setForm({ ...form, phone: e.target.value })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                placeholder="06..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">عدد الأشخاص</label>
              <input 
                type="number" 
                min={1} 
                max={20}
                value={form.people} 
                onChange={e => setForm({ ...form, people: Number(e.target.value) })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">التاريخ والوقت</label>
              <input 
                type="datetime-local" 
                required 
                value={form.date} 
                onChange={e => setForm({ ...form, date: e.target.value })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ملاحظات خاصة (اختياري)</label>
            <textarea 
              rows={3}
              value={form.notes} 
              onChange={e => setForm({ ...form, notes: e.target.value })} 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              placeholder="حساسية طعام، مناسبة خاصة..."
            />
          </div>

          {/* Image Upload Section */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors">
            <input 
              type="file" 
              id="receipt" 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
            <label htmlFor="receipt" className="cursor-pointer flex flex-col items-center gap-2">
              {previewImage ? (
                <div className="relative w-full h-48">
                  <img src={previewImage} alt="Receipt" className="w-full h-full object-contain rounded" />
                  <span className="text-sm text-emerald-600 mt-2">اضغط لتغيير الصورة</span>
                </div>
              ) : (
                <>
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                    <Upload size={24} />
                  </div>
                  <span className="text-gray-600 font-medium">ارفق إيصال الدفع (اختياري)</span>
                  <span className="text-xs text-gray-400">PNG, JPG حتى 5MB</span>
                </>
              )}
            </label>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Clock className="animate-spin" /> جاري الإرسال...
              </>
            ) : (
              'تأكيد الحجز'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="py-20 px-4 text-center">
      <h1 className="text-3xl font-bold text-emerald-900 mb-4">تواصل معنا</h1>
      <p className="text-gray-600 mb-8">نحن هنا للإجابة على استفساراتكم</p>
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm w-full max-w-md">
          <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Map /></div>
          <p>واحة تييوت، تارودانت</p>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm w-full max-w-md">
          <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Phone /></div>
          <p dir="ltr">+212 699 299 877</p>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm w-full max-w-md">
          <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Mail /></div>
          <p>itsjaafar1@gmail.com</p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
        <Footer />
        <AiConcierge />
      </div>
    </HashRouter>
  );
}