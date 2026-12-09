import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Home, Shirt, FolderKanban, Droplets, Snowflake, Minus, Plus, Calendar, Clock, MapPin, FileText, Check, ChevronRight, Users } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'house-cleaning' ? 'تنظيف منزلي' : 
    serviceType === 'wash-iron' ? 'غسيل وكي' : 
    serviceType === 'organize' ? 'ترتيب وتنظيم' :
    serviceType === 'deep-cleaning' ? 'تنظيف عميق' :
    'خدمات موسمية';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'house-cleaning':
        return <Home className="w-8 h-8 text-white" />;
      case 'wash-iron':
        return <Shirt className="w-8 h-8 text-white" />;
      case 'organize':
        return <FolderKanban className="w-8 h-8 text-white" />;
      case 'deep-cleaning':
        return <Droplets className="w-8 h-8 text-white" />;
      case 'seasonal-service':
        return <Snowflake className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'house-cleaning' ? ['2 ساعة', '3 ساعات', '4 ساعات'] :
    serviceType === 'wash-iron' ? ['2 ساعة', '3 ساعات', '4 ساعات'] :
    serviceType === 'organize' ? ['3 ساعات', '4 ساعات', '5 ساعات'] :
    serviceType === 'deep-cleaning' ? ['4 ساعات', '6 ساعات', '8 ساعات'] :
    ['3 ساعات', '4 ساعات', '5 ساعات'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'house-cleaning') {
      basePrice = 150;
      if (formData.duration === '3 ساعات') basePrice = 150;
      if (formData.duration === '4 ساعات') basePrice = 150;
    } else if (serviceType === 'wash-iron') {
      basePrice = 100;
      if (formData.duration === '3 ساعات') basePrice = 100;
      if (formData.duration === '4 ساعات') basePrice = 100;
    } else if (serviceType === 'organize') {
      basePrice = 120;
      if (formData.duration === '4 ساعات') basePrice = 120;
      if (formData.duration === '5 ساعات') basePrice = 120;
    } else if (serviceType === 'deep-cleaning') {
      basePrice = 200;
      if (formData.duration === '6 ساعات') basePrice = 200;
      if (formData.duration === '8 ساعات') basePrice = 200;
    } else if (serviceType === 'seasonal-service') {
      basePrice = 180;
      if (formData.duration === '4 ساعات') basePrice = 180;
      if (formData.duration === '5 ساعات') basePrice = 180;
    }
    
    // حساب السعر بناءً على عدد الساعات
    const hours = parseInt(formData.duration);
    const subtotal = basePrice * hours * formData.numberOfPeople;
    const tax = subtotal * 0.15;
    const totalPrice = subtotal + tax;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.duration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.duration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('يجب أن يكون عدد المساعدين على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.pickupLocation,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.duration,
      specialRequests: formData.notes,
      price: formData.price
    });
  };

  const canProceedToStep2 = formData.numberOfPeople > 0 && formData.duration;
  const canProceedToStep3 = canProceedToStep2 && formData.date && formData.time;
  const canSubmit = canProceedToStep3 && formData.pickupLocation;

  const steps = [
    { num: 1, title: 'التفاصيل', icon: Users },
    { num: 2, title: 'الموعد', icon: Calendar },
    { num: 3, title: 'التأكيد', icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f08b59] to-[#240521] p-6 rounded-b-3xl shadow-xl">
        <button
          onClick={onCancel}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            {getServiceIcon()}
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">{serviceName}</h2>
            <p className="text-orange-100 text-sm">احجز خدمتك الآن</p>
          </div>
          {formData.price > 0 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
              <p className="text-xs text-orange-100">الإجمالي</p>
              <p className="text-xl font-bold text-white">{formData.price} ر.س</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative flex flex-col items-center">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                    currentStep >= step.num
                      ? 'bg-gradient-to-br from-[#f08b59] to-[#240521] shadow-lg scale-110'
                      : 'bg-white/60 backdrop-blur-sm border-2 border-orange-200'
                  }`}
                >
                  <Icon 
                    className={`w-7 h-7 ${
                      currentStep >= step.num ? 'text-white' : 'text-gray-400'
                    }`}
                  />
                </div>
                <p className={`text-xs mt-2 ${currentStep >= step.num ? 'text-[#f08b59] font-medium' : 'text-gray-500'}`}>
                  {step.title}
                </p>

                {index < steps.length - 1 && (
                  <div className={`absolute top-8 right-[-50%] w-full h-1 rounded-full transition-all ${
                    currentStep > step.num ? 'bg-gradient-to-r from-[#f08b59] to-[#240521]' : 'bg-gray-200'
                  }`} style={{ zIndex: -1 }}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4">
        {/* Step 1: Details */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <label className="text-gray-800 font-medium">عدد المساعدين</label>
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                  className="w-14 h-14 bg-gradient-to-br from-[#f08b59] to-[#e07a48] hover:from-[#e07a48] hover:to-[#d06937] rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Minus className="w-6 h-6 text-white" />
                </button>
                
                <div className="w-24 h-24 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl flex items-center justify-center border-2 border-orange-200">
                  <span className="text-4xl font-bold text-[#f08b59]">{formData.numberOfPeople}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
                  className="w-14 h-14 bg-gradient-to-br from-[#f08b59] to-[#e07a48] hover:from-[#e07a48] hover:to-[#d06937] rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Plus className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#f08b59]" />
                </div>
                <h3 className="text-gray-800 font-bold">مدة الخدمة</h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {durations.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData({ ...formData, duration: dur })}
                    className={`w-full p-4 rounded-xl transition-all ${
                      formData.duration === dur
                        ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg'
                        : 'bg-orange-50 text-gray-700 hover:bg-orange-100 border-2 border-orange-200'
                    }`}
                  >
                    <span className="font-medium">{dur}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => canProceedToStep2 && setCurrentStep(2)}
              disabled={!canProceedToStep2}
              className={`w-full py-4 rounded-xl font-medium transition-all ${
                canProceedToStep2
                  ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              التالي
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#f08b59]" />
                </div>
                <h3 className="text-gray-800 font-bold">التاريخ</h3>
              </div>
              
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700"
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#f08b59]" />
                </div>
                <h3 className="text-gray-800 font-bold">الوقت</h3>
              </div>
              
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 py-4 rounded-xl font-medium bg-white border-2 border-orange-200 text-gray-700 hover:bg-orange-50 transition-all"
              >
                السابق
              </button>
              <button
                onClick={() => canProceedToStep3 && setCurrentStep(3)}
                disabled={!canProceedToStep3}
                className={`flex-1 py-4 rounded-xl font-medium transition-all ${
                  canProceedToStep3
                    ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#f08b59]" />
                </div>
                <h3 className="text-gray-800 font-bold">العنوان</h3>
              </div>
              
              <textarea
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                placeholder="أدخل عنوان المنزل بالتفصيل"
                rows={3}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700 resize-none"
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#f08b59]" />
                </div>
                <h3 className="text-gray-800 font-bold">ملاحظات إضافية (اختياري)</h3>
              </div>
              
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="أي متطلبات خاصة أو ملاحظات للمساعد"
                rows={3}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700 resize-none"
              />
            </div>

            {/* Order Summary */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-[#f08b59]">
              <h3 className="text-gray-800 font-bold mb-4">ملخص الطلب</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الخدمة:</span>
                  <span className="text-gray-800 font-medium">{serviceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد المساعدين:</span>
                  <span className="text-gray-800 font-medium">{formData.numberOfPeople}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">المدة:</span>
                  <span className="text-gray-800 font-medium">{formData.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">التاريخ:</span>
                  <span className="text-gray-800 font-medium">{formData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الوقت:</span>
                  <span className="text-gray-800 font-medium">{formData.time}</span>
                </div>
                <div className="border-t-2 border-orange-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-[#f08b59] font-bold">المجموع (شامل الضريبة 15%):</span>
                    <span className="text-[#240521] font-bold text-xl">{formData.price} ر.س</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 py-4 rounded-xl font-medium bg-white border-2 border-orange-200 text-gray-700 hover:bg-orange-50 transition-all"
              >
                السابق
              </button>
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className={`flex-1 py-4 rounded-xl font-medium transition-all ${
                  canSubmit
                    ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                تأكيد الحجز
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}