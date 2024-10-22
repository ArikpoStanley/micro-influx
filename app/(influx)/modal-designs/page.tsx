"use client";

import { Button } from "@/components/Button";
import { BrandActiveModal } from "@/components/modals/BrandActiveModal";
import { BrandCampaignModal } from "@/components/modals/BrandCampaignModal";
import { BrandReportsModal } from "@/components/modals/BrandReportsModal";
import { BrandSuccessModal } from "@/components/modals/BrandSuccessModal";
import { BrandSuccessfulModal } from "@/components/modals/BrandSuccessfulModal";
import { CampaignReportsModal } from "@/components/modals/CampaignReportsModal";
import { CampaignReportsPreview } from "@/components/modals/CampaignReportsPreview";
import { ExperienceModal } from "@/components/modals/ExperienceModal";
import { TransactionReceipt } from "@/components/modals/TransactionReceipt";
import useModal from "@/hooks/useModalHook";

const Page = () => {
  const {
    isOpen: isCampaignModalOpen,
    openModal: openCampaignModal,
    closeModal: closeCampaignModal,
  } = useModal();

  const {
    isOpen: isReportsModalOpen,
    openModal: openReportsModal,
    closeModal: closeReportsModal,
  } = useModal();

  const {
    isOpen: isSuccessModalOpen,
    openModal: openSuccessModal,
    closeModal: closeSuccessModal,
  } = useModal();

  const {
    isOpen: isInfluencerReportModalOpen,
    openModal: openInfluencerReportModal,
    closeModal: closeInfluencerReportModal,
  } = useModal();

  const {
    isOpen: isCampaignReportModalOpen,
    openModal: openCampaignReportModal,
    closeModal: closeCampaignReportModal,
  } = useModal();

  const {
    isOpen: isExperienceModalOpen,
    openModal: openExperienceModal,
    closeModal: closeExperienceReportModal,
  } = useModal();

  const {
    isOpen: isSuccessfulModalOpen,
    openModal: openSuccessfulModal,
    closeModal: closeSuccessfulReportModal,
  } = useModal();

  const {
    isOpen: isActiveModalOpen,
    openModal: openActiveModal,
    closeModal: closeActiveModal,
  } = useModal();

  const {
    isOpen: isTransactionReceipt,
    openModal: openTransactionReceipt,
    closeModal: closeTransactionReceipt,
  } = useModal();

  return (
    <div>
      <div className="flex flex-col gap-8">
        <p>Complete Campaign Modal (Brand)</p>
        <BrandCampaignModal
          isOpen={isCampaignModalOpen}
          onClose={closeCampaignModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openCampaignModal} />
        </div>

        <p>Successful Modal (Brand)</p>
        <BrandSuccessfulModal
          isOpen={isSuccessfulModalOpen}
          onClose={closeSuccessfulReportModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openSuccessfulModal} />
        </div>

        <p>Brand Active Modal (Brand)</p>
        <BrandActiveModal
          isOpen={isActiveModalOpen}
          onClose={closeActiveModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openActiveModal} />
        </div>

        <p>Reports Modal (Brand)</p>
        <BrandReportsModal
          isOpen={isReportsModalOpen}
          onClose={closeReportsModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openReportsModal} />
        </div>

        <p>Success Modal (Brand)</p>
        <BrandSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={closeSuccessModal}
        />

        <div className="w-40">
          <Button label="click" onClick={openSuccessModal} />
        </div>

        <p>Campaign Report Modal (Influencer)</p>
        <CampaignReportsModal
          isOpen={isInfluencerReportModalOpen}
          onClose={closeInfluencerReportModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openInfluencerReportModal} />
        </div>

        <p>Report Details Modal (Influencer)</p>
        <CampaignReportsPreview
          isOpen={isCampaignReportModalOpen}
          onClose={closeCampaignReportModal}
        />

        <div className="w-40">
          <Button label="click" onClick={openCampaignReportModal} />
        </div>

        <p>Experience Modal (Influencer)</p>
        <ExperienceModal
          isOpen={isExperienceModalOpen}
          onClose={closeExperienceReportModal}
        />
        <div className="w-40">
          <Button label="click" onClick={openExperienceModal} />
        </div>

        <p>Transaction Receipt (influencer)</p>
        <TransactionReceipt
          isOpen={isTransactionReceipt}
          onClose={closeTransactionReceipt}
        />

        <div className="w-40">
          <Button label="click" onClick={openTransactionReceipt} />
        </div>
      </div>
    </div>
  );
};

export default Page;
