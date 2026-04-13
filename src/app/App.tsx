import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { FeaturedFreelancers } from "./components/FeaturedFreelancers";
import { TrustSection } from "./components/TrustSection";
import { FinalCTA } from "./components/FinalCTA";
import { ContractProposalModal } from "./components/ContractProposalModal";
import { DeveloperSignupModal } from "./components/DeveloperSignupModal";

export default function App() {
  const [isContractModalOpen, setIsContractModalOpen] = useState(false);
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation
        onOpenContractModal={() => setIsContractModalOpen(true)}
        onOpenDeveloperModal={() => setIsDeveloperModalOpen(true)}
      />
      <Hero
        onOpenContractModal={() => setIsContractModalOpen(true)}
        onOpenDeveloperModal={() => setIsDeveloperModalOpen(true)}
      />
      <HowItWorks />
      <FeaturedFreelancers />
      <TrustSection />
      <FinalCTA onOpenContractModal={() => setIsContractModalOpen(true)} />

      {/* Modals */}
      <ContractProposalModal
        isOpen={isContractModalOpen}
        onClose={() => setIsContractModalOpen(false)}
      />
      <DeveloperSignupModal
        isOpen={isDeveloperModalOpen}
        onClose={() => setIsDeveloperModalOpen(false)}
      />
    </div>
  );
}