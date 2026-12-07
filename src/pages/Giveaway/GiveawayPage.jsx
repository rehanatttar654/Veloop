import React, { useState } from 'react';
import { useGiveaway } from '../../context/GiveawayContext';
import GiveawayHero from '../../components/GiveawayHero/GiveawayHero';
import GiveawayStats from '../../components/GiveawayStats/GiveawayStats';
import FeaturedGiveaways from '../../components/FeaturedGiveaways/FeaturedGiveaways';
import HowToParticipate from '../../components/HowToParticipate/HowToParticipate';
import WinnerSlider from '../../components/WinnerSlider/WinnerSlider';
import WinnersTabs from '../../components/WinnersTabs/WinnersTabs';
import TrustSection from '../../components/TrustSection/TrustSection';
import GiveawayRules from '../../components/GiveawayRules/GiveawayRules';
import FAQ from '../../components/FAQ/FAQ';
import PrizeClaimModal from '../../components/PrizeClaimModal/PrizeClaimModal';
import VeloopLoader, {
  GiveawayErrorState,
  GiveawayEmptyState,
} from '../../components/VeloopLoader/VeloopLoader';

export default function GiveawayPage() {
  const { viewState, retryLoad, setViewState } = useGiveaway();
  const [claimModalWinner, setClaimModalWinner] = useState(null);

  if (viewState === 'loading') return <VeloopLoader />;
  if (viewState === 'error') return <GiveawayErrorState onRetry={retryLoad} />;
  if (viewState === 'empty') {
    return (
      <div className="container">
        <GiveawayEmptyState
          title="No Current Giveaway"
          description="The next giveaway is being prepared. Check back soon for exciting VELOOP Rewards!"
          actionLabel="Return to Active Demo"
          onAction={() => setViewState('success')}
        />
      </div>
    );
  }

  return (
    <main>
      <GiveawayHero />
      <GiveawayStats />

      {/* Featured Giveaways + How to Participate Composition */}
      <section className="py-2">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-8">
              <FeaturedGiveaways />
            </div>
            <div className="col-12 col-lg-4">
              <HowToParticipate />
            </div>
          </div>
        </div>
      </section>

      <WinnerSlider />
      <WinnersTabs onOpenClaimModal={(record) => setClaimModalWinner(record)} />
      <TrustSection />

      {/* Rules & FAQ Side by Side */}
      <section id="rules-faq" className="py-3 mb-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <GiveawayRules />
            </div>
            <div className="col-12 col-lg-6">
              <FAQ />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-top border-secondary-subtle py-4 mt-3">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2 small text-secondary">
          <span>© 2026 VELOOP Rewards. All giveaway stats &amp; winner IDs shown are demo data.</span>
          <span>Have questions? Contact VELOOP Rewards support.</span>
        </div>
      </footer>

      {claimModalWinner && (
        <PrizeClaimModal
          winnerRecord={claimModalWinner}
          onClose={() => setClaimModalWinner(null)}
        />
      )}
    </main>
  );
}