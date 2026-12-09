import { AlertTriangle, Trash2, XCircle } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 rounded-3xl max-w-sm w-full p-8 animate-scale-in border-2 border-orange-200 shadow-2xl">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl blur-xl opacity-30"></div>
            <div className="relative bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-4 shadow-lg">
              <AlertTriangle className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-gray-800 text-center mb-3 text-xl font-bold">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed text-sm">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-2xl p-4 mb-6 border-2 border-red-200">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-700 flex-shrink-0" />
            <p className="text-sm text-red-700 font-medium">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-orange-50 text-gray-800 rounded-xl py-4 transition-all font-medium border-2 border-orange-200 hover:border-orange-300 flex items-center justify-center gap-2 shadow-sm hover:shadow"
          >
            <XCircle className="w-5 h-5 text-gray-600" />
            <span>إلغاء</span>
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl py-4 transition-all font-medium shadow-lg hover:shadow-xl flex items-center justify-center gap-2 active:scale-95"
          >
            <Trash2 className="w-5 h-5" />
            <span>حذف الحساب</span>
          </button>
        </div>

        {/* Bottom Icon */}
        <div className="flex justify-center mt-6">
          <div className="flex items-center gap-2 opacity-50">
            <span className="text-2xl">🧽</span>
            <span className="text-xs text-gray-500 font-medium">STAR SUD</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
