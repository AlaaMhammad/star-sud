import { useState } from 'react';
import { Order } from '../App';
import { Calendar, Clock, Users, MapPin, FileText, Home, Shirt, FolderKanban, Droplets, Snowflake } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'in-progress':
        return 'bg-gradient-to-r from-[#f08b59] to-[#e07a48] text-white';
      case 'pending':
        return 'bg-gradient-to-r from-orange-400 to-orange-500 text-white';
      case 'cancelled':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'house-cleaning':
        return 'تنظيف منزلي';
      case 'wash-iron':
        return 'غسيل وكي';
      case 'organize':
        return 'ترتيب وتنظيم';
      case 'deep-cleaning':
        return 'تنظيف عميق';
      case 'seasonal-service':
        return 'خدمات موسمية';
      default:
        return 'خدمة تنظيف';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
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
      default:
        return <Home className="w-8 h-8 text-white" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Header with Logo */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl flex items-center justify-center text-3xl shadow-lg">
            🧽
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">حجوزاتي</h1>
            <p className="text-sm text-gray-600">جميع حجوزاتك في مكان واحد</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm p-2 rounded-2xl">
          <button
            onClick={() => setActiveFilter('all')}
            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-md'
                : 'text-gray-600 hover:bg-orange-50'
            }`}
          >
            الكل ({orders.length})
          </button>
          <button
            onClick={() => setActiveFilter('in-progress')}
            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'in-progress'
                ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-md'
                : 'text-gray-600 hover:bg-orange-50'
            }`}
          >
            جارية ({orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length})
          </button>
          <button
            onClick={() => setActiveFilter('completed')}
            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'completed'
                ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-md'
                : 'text-gray-600 hover:bg-orange-50'
            }`}
          >
            مكتملة ({orders.filter(o => o.status === 'completed').length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-8 text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-[#f08b59]" />
            </div>
            <h3 className="text-gray-800 font-bold mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">لم تقم بأي حجوزات بعد</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-orange-100 hover:shadow-lg transition-all"
            >
              {/* Order Header */}
              <div className="bg-gradient-to-br from-[#f08b59] to-[#240521] p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{getServiceName(order.serviceType)}</h3>
                      <p className="text-orange-100 text-sm">#{order.id}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-5">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-[#f08b59]" />
                    </div>
                    <span className="text-gray-600">التاريخ:</span>
                    <span className="text-gray-800 font-medium">{order.date}</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-[#f08b59]" />
                    </div>
                    <span className="text-gray-600">الوقت:</span>
                    <span className="text-gray-800 font-medium">{order.time}</span>
                  </div>

                  {order.numberOfPeople && (
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-[#f08b59]" />
                      </div>
                      <span className="text-gray-600">عدد المساعدين:</span>
                      <span className="text-gray-800 font-medium">{order.numberOfPeople}</span>
                    </div>
                  )}

                  {order.tourDuration && (
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-4 h-4 text-[#f08b59]" />
                      </div>
                      <span className="text-gray-600">المدة:</span>
                      <span className="text-gray-800 font-medium">{order.tourDuration}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-[#f08b59]" />
                    </div>
                    <span className="text-gray-600">العنوان:</span>
                    <span className="text-gray-800 font-medium flex-1">{order.address}</span>
                  </div>

                  {order.details && (
                    <div className="flex items-start gap-3 text-sm">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-[#f08b59]" />
                      </div>
                      <div className="flex-1">
                        <span className="text-gray-600">التفاصيل:</span>
                        <p className="text-gray-800 mt-1">{order.details}</p>
                      </div>
                    </div>
                  )}

                  {order.specialRequests && (
                    <div className="flex items-start gap-3 text-sm">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-[#f08b59]" />
                      </div>
                      <div className="flex-1">
                        <span className="text-gray-600">ملاحظات:</span>
                        <p className="text-gray-800 mt-1">{order.specialRequests}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Price and Actions */}
                <div className="border-t-2 border-orange-100 pt-4 mt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600">المبلغ الإجمالي</p>
                      <p className="text-2xl font-bold text-[#f08b59]">{order.price} ر.س</p>
                      <p className="text-xs text-gray-500">(شامل ضريبة 15%)</p>
                    </div>
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="bg-gradient-to-r from-[#f08b59] to-[#240521] text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
                      >
                        إعادة الحجز
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}