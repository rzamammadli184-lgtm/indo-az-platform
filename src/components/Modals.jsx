import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  FileCheck, 
  Play, 
  Download, 
  Building2,
  Lock,
  Sparkles
} from 'lucide-react';
import { siteConfig } from '../data/siteData';

// 1. Quick Donation Modal
export function DonateModal({ isOpen, onClose, initialCampaign }) {
  const [frequency, setFrequency] = useState('monthly');
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [category, setCategory] = useState('Ümumi fond');
  const [isSuccess, setIsSuccess] = useState(false);

  React.useEffect(() => {
    if (initialCampaign) {
      if (initialCampaign.amount) setAmount(initialCampaign.amount);
      if (initialCampaign.frequency) setFrequency(initialCampaign.frequency);
      if (initialCampaign.category) setCategory(initialCampaign.category);
    }
  }, [initialCampaign, isOpen]);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const presets = [10, 20, 50, 100, 200];
  const finalAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 border border-gray-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-indo-green flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-indo-dark">İanəniz Qəbul Edildi!</h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              {finalAmount} AZN dəyərində xeyirxah dəstəyiniz üçün dərin minnətdarlığımızı bildiririk. Şəffaflıq hesabatımızda əks olunacaqdır.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indo-coral/15 text-indo-coral flex items-center justify-center">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-indo-dark">Təhlükəsiz İanə</h3>
                <p className="text-xs text-gray-500">256-bit SSL şifrələnmə ilə qorunur</p>
              </div>
            </div>

            {/* Campaign Name If Preset */}
            {initialCampaign && (
              <div className="p-3 bg-emerald-50 rounded-xl text-xs text-indo-dark border border-emerald-200">
                <span className="font-bold">Seçilmiş Layihə: </span>
                <span>{initialCampaign.title}</span>
              </div>
            )}

            {/* Frequency Toggle */}
            <div className="bg-gray-100 p-1 rounded-xl grid grid-cols-2 text-xs font-bold text-center">
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`py-2 rounded-lg transition-all ${
                  frequency === 'monthly' ? 'bg-indo-dark text-white shadow' : 'text-gray-600'
                }`}
              >
                Aylıq Dəstək (Davamlı)
              </button>
              <button
                type="button"
                onClick={() => setFrequency('once')}
                className={`py-2 rounded-lg transition-all ${
                  frequency === 'once' ? 'bg-indo-dark text-white shadow' : 'text-gray-600'
                }`}
              >
                Birdəfəlik İanə
              </button>
            </div>

            {/* Amount Presets */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2">Məbləğ Seçin:</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {presets.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => { setAmount(val); setCustomAmount(''); }}
                    className={`py-2.5 rounded-xl font-bold text-sm border transition-all ${
                      !customAmount && amount === val
                        ? 'bg-indo-coral text-white border-indo-coral shadow-sm'
                        : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-indo-coral'
                    }`}
                  >
                    {val} ₼
                  </button>
                ))}
                <input
                  type="number"
                  placeholder="Digər"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="py-2.5 px-1.5 text-center text-xs sm:text-sm font-bold rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indo-coral"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-500">Ödəniş Metodu:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  className="p-3 border-2 border-indo-green rounded-xl bg-emerald-50/50 text-center text-xs font-bold text-indo-dark flex flex-col items-center gap-1"
                >
                  <Lock className="w-4 h-4 text-indo-green" />
                  <span>Bank Kartı</span>
                </button>
                <button
                  type="button"
                  className="p-3 border border-gray-200 rounded-xl bg-white text-center text-xs font-bold text-gray-700 flex flex-col items-center gap-1 hover:border-gray-300"
                >
                  <span className="font-extrabold text-sm tracking-tight text-black">Pay</span>
                  <span>Apple Pay</span>
                </button>
                <button
                  type="button"
                  className="p-3 border border-gray-200 rounded-xl bg-white text-center text-xs font-bold text-gray-700 flex flex-col items-center gap-1 hover:border-gray-300"
                >
                  <Building2 className="w-4 h-4 text-indo-dark" />
                  <span>Birbank / ABB</span>
                </button>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-indo-coral hover:bg-indo-coralDark text-white font-bold text-base transition-all shadow-lg shadow-indo-coral/30 flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>{finalAmount || 0} ₼ İanəni Təsdiq Et</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// 2. Volunteer Modal
export function VolunteerModal({ isOpen, onClose }) {
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 border border-gray-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-indo-green flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-indo-dark">Müraciətiniz Qəbul Olundu!</h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              Xeyirxahlıq ailəmizə qoşulmaq istədiyiniz üçün təşəkkür edirik. Koordinatorlarımız ən qısa müddətdə sizinlə əlaqə saxlayacaq.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indo-green/10 text-indo-green flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-indo-dark">Könüllü Komandasına Qoşul</h3>
                <p className="text-xs text-gray-500">Zamanını və bacarığını xeyirxahlığa həsr et</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Ad və Soyadınız *</label>
              <input type="text" required placeholder="Məs: Leyla Əliyeva" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Telefon *</label>
                <input type="tel" required placeholder="+994 50 000 00 00" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Elektron Poçt</label>
                <input type="email" placeholder="leyla@misal.az" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Peşəniz və ya Təhsil Sahəniz</label>
              <input type="text" placeholder="Məs: Tələbə, Müəllim, Həkim, Dizayner..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Hansı Sahədə Kömək Etmək İstərdiniz?</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral">
                <option>Region səfərlərində və yardım paylanmasında iştirak</option>
                <option>Uşaqlar və tələbələr üçün tədris/maarifləndirmə</option>
                <option>Tədbirlərin təşkili və foto/video çəkiliş</option>
                <option>İnzibati və logistik dəstək</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indo-dark hover:bg-indo-green text-white font-bold text-sm transition-colors shadow-md mt-2"
            >
              Müraciəti Tamamla
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// 3. Aid Request Modal (Yardım Müraciəti)
export function AidRequestModal({ isOpen, onClose }) {
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 border border-gray-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-indo-green flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-indo-dark">Müraciətiniz Qeydə Alındı</h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              Sosial komissiyamız məlumatları konfidensial şəkildə araşdıraraq ən qısa müddətdə sizinlə əlaqə saxlayacaqdır.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indo-coral/15 text-indo-coral flex items-center justify-center">
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-indo-dark">Sosial Yardım Müraciəti</h3>
                <p className="text-xs text-gray-500">Məlumatlarınız tam məxfi saxlanılır</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Ad, Soyad və Ata adı *</label>
              <input type="text" required placeholder="Müraciət edən şəxsin tam adı" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Əlaqə Nömrəsi *</label>
                <input type="tel" required placeholder="+994 50 000 00 00" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Şəhər / Rayon *</label>
                <input type="text" required placeholder="Məs: Şamaxı, Bakı, Tərtər..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Yardım Növü</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral">
                <option>Aztəminatlı ailə üçün ərzaq və məişət dəstəyi</option>
                <option>Tələbə üçün təhsil haqqı və ya təqaüd</option>
                <option>Şəhid və ya qazi ailəsi üzrə sosial dəstək</option>
                <option>Fiziki imkanları məhdud şəxslər üçün tibbi/sosial yardım</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Vəziyyət Haqqında Qısa Məlumat *</label>
              <textarea rows="3" required placeholder="Ailə tərkibi və əsas ehtiyacları qeyd edin..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indo-dark hover:bg-indo-coral text-white font-bold text-sm transition-colors shadow-md mt-2"
            >
              Müraciəti Göndər
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// 4. Video Report Modal (Oktyabr 2026 Video Preview)
export function VideoReportModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-indo-dark rounded-3xl max-w-2xl w-full p-6 text-white relative shadow-2xl border border-white/20">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <div>
            <span className="text-xs font-bold text-indo-mint uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full">
              Rəsmi Fəaliyyət Videosu
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
              Oktyabr 2026 Hesabat Videosu
            </h3>
            <p className="text-xs text-gray-300 mt-1">
              Google Fonts Poppins tipoqrafiyası və rəsmi Suno himni («İNDO Himni») ilə hazırlanmış aylıq hesabat.
            </p>
          </div>

          {/* Video Player Display Container */}
          <div className="aspect-video bg-black/60 rounded-2xl overflow-hidden border border-white/10 relative flex items-center justify-center">
            <video 
              controls 
              autoPlay 
              className="w-full h-full object-contain"
              poster="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop"
            >
              <source src="/indo_az_oktyabr_2026_hesabat.mp4" type="video/mp4" />
              Sizin brauzeriniz video pleyerini dəstəkləmir.
            </video>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-gray-400">
            <span>Video faylı: indo_az_oktyabr_2026_hesabat.mp4</span>
            <a
              href="file:///c:/Users/rzama/OneDrive/Pictures/%C4%B0ndo.az/hesabat%20videosu%20Oktyabr%202026/indo_az_oktyabr_2026_hesabat.mp4"
              target="_blank"
              rel="noreferrer"
              className="text-indo-mint hover:underline font-semibold"
            >
              Faylı birbaşa aç
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Rules & Privacy Modal
export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 border border-gray-100 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <h3 className="text-xl font-bold text-indo-dark">
            Məxfilik və İstifadə Qaydaları
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto py-4 space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed pr-2">
          <section>
            <h4 className="font-bold text-indo-dark text-sm mb-1">1. Ümumi Müddəalar</h4>
            <p>
              Bu qaydalar {siteConfig.legalName} («İNDO») tərəfindən idarə olunan indo.az veb-platformasının istifadə şərtlərini və toplanan ianələrin şəffaf idarə edilməsi prinsiplərini müəyyən edir.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-indo-dark text-sm mb-1">2. Şəffaflıq və Hesabatlılıq</h4>
            <p>
              Toplanan bütün vəsaitlər birbaşa təşkilatın rəsmi bank hesablarına daxil olur. Təşkilat hər ayın sonunda toplanmış və xərclənmiş vəsaitlər haqqında ictimai fəaliyyət hesabatı dərc edir.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-indo-dark text-sm mb-1">3. Məlumatların Məxfiliyi (Privacy Policy)</h4>
            <p>
              İanəçilərin və yardım alan ailələrin şəxsi məlumatları (ad, əlaqə nömrəsi, bank məlumatları) «Fərdi məlumatlar haqqında» Azərbaycan Respublikasının Qanununa uyğun olaraq 256-bit SSL şifrələnmə ilə qorunur və üçüncü tərəflərə ötürülmür.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-indo-dark text-sm mb-1">4. Könüllülük və Yardım Qaydaları</h4>
            <p>
              İctimai Birliyə könüllü qoşulmaq və ya yardım üçün müraciət etmək tamamilə ödənişsizdir. Bütün müraciətlər İctimai Birliyin nizamnaməsinə uyğun olaraq obyektiv araşdırılır.
            </p>
          </section>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-indo-dark text-white font-semibold text-xs hover:bg-indo-dark/90 transition-colors"
          >
            Anladım və Qəbul Edirəm
          </button>
        </div>
      </div>
    </div>
  );
}
