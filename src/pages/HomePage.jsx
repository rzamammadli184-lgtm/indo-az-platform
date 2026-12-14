import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import DonationCalculator from '../components/DonationCalculator';
import EducationSpotlight from '../components/EducationSpotlight';
import NeedsGrid from '../components/NeedsGrid';
import CampaignsGrid from '../components/CampaignsGrid';
import HowToHelpSection from '../components/HowToHelpSection';
import ReportsSection from '../components/ReportsSection';
import PartnersMarquee from '../components/PartnersMarquee';
import CtaBanner from '../components/CtaBanner';
import { ArrowRight, Users, Sparkles } from 'lucide-react';

export default function HomePage({ 
  onOpenDonate, 
  onWatchReport, 
  onSelectDonationFromCalculator,
  onSelectCategory,
  onStartDonationWithAmount
}) {
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero 
        onOpenDonate={() => onOpenDonate()}
        onWatchReport={onWatchReport}
      />

      {/* 2. Embedded Interactive Donation Widget */}
      <section className="relative z-20 -mt-10 sm:-mt-14 max-w-5xl mx-auto px-4 sm:px-6">
        <DonationCalculator 
          onSelectDonation={onSelectDonationFromCalculator}
        />
      </section>

      {/* 3. Slide 2: Education Spotlight ("Təhsil hər gəncin haqqıdır") */}
      <EducationSpotlight 
        onSupportEducation={(cat) => onSelectCategory(cat)}
      />

      {/* 4. Slide 3: All Needs Grid ("Yalnız təhsil yox. Hər ehtiyac üçün.") */}
      <NeedsGrid 
        onSelectCategory={onSelectCategory}
      />

      {/* 5. Active Campaigns Preview (Strictly NO money scale / progress bars) */}
      <div className="relative bg-[#F4F7F5] pb-16">
        <CampaignsGrid 
          onSelectCampaign={(camp) => onOpenDonate(camp)}
        />
        {/* Call to View All Campaigns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 text-center">
          <Link
            to="/kampaniyalar"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#0B251F] text-white hover:bg-[#123830] border border-white/10 text-sm font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <span>Bütün Kampaniyalar və Detallar</span>
            <ArrowRight className="w-4 h-4 text-[#5ECDAF]" />
          </Link>
        </div>
      </div>

      {/* 6. Slide 4: How To Help Steps ("Köməyə necə başlamaq olar") */}
      <HowToHelpSection 
        onStartDonation={onStartDonationWithAmount}
      />

      {/* 7. Slide 1: Reports Section with Oktyabr 2026 Video & Transparency */}
      <ReportsSection 
        onWatchVideoReport={onWatchReport}
      />

      {/* 8. Verified Partners */}
      <PartnersMarquee />

      {/* 9. Slide 5: Grand Finale CTA Banner */}
      <CtaBanner 
        onOpenDonate={() => onOpenDonate()}
      />
    </div>
  );
}
