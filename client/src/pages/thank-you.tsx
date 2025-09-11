import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { OptimizedImage } from "@/components/optimized-image";

export default function ThankYou() {
  const [, setLocation] = useLocation();
  const [referralCode, setReferralCode] = useState("");

  useEffect(() => {
    // Get referral code from localStorage or URL params
    const urlParams = new URLSearchParams(window.location.search);
    const codeFromUrl = urlParams.get("code");
    const storedCode = localStorage.getItem("pvgReferralCode");
    
    const code = codeFromUrl || storedCode || "PVG-THANK-YOU";
    setReferralCode(code);
  }, []);

  const getReferralLink = () => {
    return `${window.location.origin}?ref=${encodeURIComponent(referralCode)}`;
  };

  const copyReferralLink = () => {
    const link = getReferralLink();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link);
    }
  };

  const shareReferralLink = () => {
    const link = getReferralLink();
    if (navigator.share) {
      navigator.share({
        title: "Join PVG Priority Waitlist",
        text: "Join me on the Pro Vending Group waitlist for smart vending solutions!",
        url: link
      }).catch(() => {
        copyReferralLink();
      });
    } else {
      copyReferralLink();
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Confirmation card */}
        <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-950" data-testid="text-thank-you-title">
            Thank you - you're on the list!
          </h1>
          <p className="mt-3 text-blue-900/80" data-testid="text-thank-you-message">
            We've received your request and will review your site information. We'll email your invite soon.
          </p>

          {/* Hero image */}
          <div className="mt-6 mx-auto max-w-xl aspect-[16/9] rounded-3xl overflow-hidden border border-blue-100 shadow-sm">
            <OptimizedImage 
              loading="lazy" 
              src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=1920&q=60" 
              alt="Vending machine being delivered into a bright, modern indoor space" 
              className="w-full h-full object-cover" 
              width={800}
              height={450}
              quality={75}
            />
          </div>
        </div>

        {/* Referral upsell */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-left">
          <div className="font-semibold text-blue-950">Move up the list</div>
          <p className="text-sm text-blue-900/80 mt-1">
            Share your unique referral link. Each successful referral moves you up the waitlist and speeds up your installation date.
          </p>
          <div className="mt-3 flex flex-col sm:flex-row gap-2">
            <input 
              readOnly 
              value={getReferralLink()} 
              className="flex-1 px-3 py-2 rounded-xl border border-blue-200 bg-white text-sm"
              data-testid="input-referral-link"
            />
            <button 
              onClick={copyReferralLink} 
              className="px-4 py-2 rounded-xl text-white font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#F05A25" }}
              data-testid="button-copy-referral"
            >
              Copy link
            </button>
            <button 
              onClick={shareReferralLink} 
              className="px-4 py-2 rounded-xl border border-blue-200 bg-white font-medium hover:bg-blue-50 transition-colors"
              data-testid="button-share-referral"
            >
              Share
            </button>
          </div>
          <p className="text-xs text-blue-900/60 mt-2">
            Referral guarantee: each verified install from your link moves your place up according to our priority rules.
          </p>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setLocation("/")}
            className="text-blue-600 hover:text-blue-800 underline"
            data-testid="button-back-home"
          >
            ← Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
