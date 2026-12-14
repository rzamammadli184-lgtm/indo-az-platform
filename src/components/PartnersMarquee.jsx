import React from 'react';
import { Handshake } from 'lucide-react';

export default function PartnersMarquee() {
  const partnerLogos = [
    { id: 1, src: '/assets/partners/Partner-1-DCxIRkDH.jpeg', alt: 'Partnyor 1' },
    { id: 2, src: '/assets/partners/Partner-2.jpg', alt: 'Partnyor 2' },
    { id: 3, src: '/assets/partners/Partner-3.jpg', alt: 'Partnyor 3' },
    { id: 4, src: '/assets/partners/Partner-4-1WP4-cUr.jpeg', alt: 'Partnyor 4' },
    { id: 5, src: '/assets/partners/Partner-5.jpg', alt: 'Partnyor 5' },
    { id: 6, src: '/assets/partners/Partner-6.jpg', alt: 'Partnyor 6' },
    { id: 7, src: '/assets/partners/Partner-7-MnTsrRwl.jpeg', alt: 'Partnyor 7' },
    { id: 8, src: '/assets/partners/Partner-8-DGcNCnOs.jpg', alt: 'Partnyor 8' },
    { id: 9, src: '/assets/partners/Partner-9-C4zWodGz.jpg', alt: 'Partnyor 9' },
    { id: 10, src: '/assets/partners/Partner-10-ChNEv9wL.jpg', alt: 'Partnyor 10' },
    { id: 11, src: '/assets/partners/Partner-11-BNoFawuq.jpg', alt: 'Partnyor 11' },
    { id: 12, src: '/assets/partners/Partner-12-Cfa80ZNq.jpg', alt: 'Partnyor 12' },
    { id: 13, src: '/assets/partners/Partner-13-DCAg3d2i.jpg', alt: 'Partnyor 13' },
    { id: 14, src: '/assets/partners/Partner-14-CI2qFaRV.jpg', alt: 'Partnyor 14' },
    { id: 15, src: '/assets/partners/Partner-15-Cg8IGFE5.png', alt: 'Partnyor 15' },
    { id: 16, src: '/assets/partners/Partner-16-C_cPM791.jpg', alt: 'Partnyor 16' },
    { id: 17, src: '/assets/partners/Partner-17-BAoZioqi.jpg', alt: 'Partnyor 17' },
    { id: 18, src: '/assets/partners/Partner-18-DQDfZYhr.jpg', alt: 'Partnyor 18' },
    { id: 19, src: '/assets/partners/Partner-19-CW8Zso5f.jpg', alt: 'Partnyor 19' },
    { id: 20, src: '/assets/partners/Partner-20-B3sKUxd2.png', alt: 'Partnyor 20' },
    { id: 21, src: '/assets/partners/Partner-21-Br-fBLHw.png', alt: 'Partnyor 21' },
    { id: 22, src: '/assets/partners/Partner-22-0ZU0j11u.png', alt: 'Partnyor 22' },
    { id: 23, src: '/assets/partners/Partner-23-DOM08CP5.png', alt: 'Partnyor 23' },
    { id: 24, src: '/assets/partners/Partner-24-CLKubYSb.png', alt: 'Partnyor 24' },
    { id: 25, src: '/assets/partners/Partner-25-DgbeHzCR.png', alt: 'Partnyor 25' },
    { id: 27, src: '/assets/partners/Partner-27-DKxsXn5b.jpg', alt: 'Partnyor 27' },
    { id: 28, src: '/assets/partners/Partner-28-CXsrTx6A.jpg', alt: 'Partnyor 28' },
  ];

  // Duplicate for seamless infinite loop carousel
  const marqueeItems = [...partnerLogos, ...partnerLogos];

  return (
    <section className="py-16 bg-[#F4F8F6] dark:bg-[#041510] text-[#0D2B24] dark:text-white border-t border-b border-emerald-950/10 dark:border-white/5 overflow-hidden relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2.5 text-[#007052] dark:text-[#5ECDAF] text-xs font-bold uppercase tracking-wider">
          <Handshake className="w-4 h-4" />
          <span>Rəsmi Əməkdaşlıq Edilən Tərəfdaş Şirkətlər</span>
        </div>
        <p className="text-xs text-slate-600 dark:text-gray-400">
          indo.az ilə birgə sosial məsuliyyət və xeyriyyə layihələri həyata keçirən qurumlar
        </p>
      </div>

      {/* Infinite Scrolling Logo Carousel */}
      <div className="relative w-full overflow-hidden mask-gradient-x">
        {/* Subtle blur gradients on left/right for smooth fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#F4F8F6] dark:from-[#041510] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#F4F8F6] dark:from-[#041510] to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center gap-6 sm:gap-8 py-3">
          {marqueeItems.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="w-36 h-20 sm:w-44 sm:h-24 px-4 py-2.5 rounded-2xl bg-white dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] border border-emerald-950/10 dark:border-white/10 hover:border-[#007052]/40 dark:hover:border-[#5ECDAF]/40 backdrop-blur-md transition-all duration-300 flex items-center justify-center shrink-0 group shadow-sm hover:scale-105"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-12 max-w-[120px] sm:max-h-14 sm:max-w-[140px] w-auto h-auto object-contain filter brightness-95 contrast-105 group-hover:brightness-105 dark:group-hover:brightness-110 transition-all"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
