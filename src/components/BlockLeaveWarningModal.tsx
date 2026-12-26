'use client';

import Dialog from './Dialog';
import { LeaveOpportunity } from '../types/holiday';
import { useLeaveStore } from '../store/useLeaveStore';

interface BlockLeaveWarningModalProps {
  opportunity: LeaveOpportunity | null;
  onClose: () => void;
}

export default function BlockLeaveWarningModal({ opportunity, onClose }: BlockLeaveWarningModalProps) {
  const { setAlgorithmMode, addPackageToPlan } = useLeaveStore();

  return (
    <Dialog isOpen={opportunity !== null} title="Önce uzun bir tatil seçmek ister misiniz?" onClose={onClose}>
      {opportunity && (
        <>
          <p className="text-sm leading-relaxed text-muted">
            Bu paket {opportunity.totalOffDays} gün sürüyor. İş Kanunu, yıllık iznin bir bölümünün en az 10
            gün kesintisiz kullanılmasını ister. Uzun bloğu önce planlarsanız kalan izni kısa tatillere
            bölebilirsiniz.
          </p>
          <div className="mt-6 grid gap-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setAlgorithmMode('long-block');
                onClose();
              }}
            >
              Uzun tatilleri göster
            </button>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                addPackageToPlan(opportunity);
                onClose();
              }}
            >
              Yine de plana ekle
            </button>
          </div>
        </>
      )}
    </Dialog>
  );
}
