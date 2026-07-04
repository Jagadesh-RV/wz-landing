import { useState } from "react";
const imagemarried = "/pics/imagemarried.png";
const imageplanning = "/pics/imageplanning.png";
const imagevendor = "/pics/imagevendor.png";
const imageexplorer = "/pics/explorer.png";
const wedzatlogo = "/pics/wedzat.png";

interface RoleSelectionModalProps {
  onPlanningCouple: () => void;
  onMarriedCouple: () => void;
  onExplore: () => void;
  onVendor: () => void;
  onClose: () => void;
}

export default function RoleSelectionModal({
  onPlanningCouple,
  onMarriedCouple,
  onExplore,
  onVendor,
  onClose,
}: RoleSelectionModalProps) {
  const [visible, setVisible] = useState(true);

  const close = () => {
    onClose();
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[8000] bg-white flex items-center justify-center"
      onClick={close}
    >
      <div
        className="w-[390px] min-h-[200px] bg-[#F8F8F8] px-5 pt-9 pb-10 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-3">
          <img src={wedzatlogo}></img>
        </div>

        <h2 className="text-center text-[22px] font-bold text-[#111]">
          Choose your Path
        </h2>
        <p className="mt-[6px] text-center text-[13.5px] text-[#555] leading-[1.6]">
          Tell us where you are in your wedding journey<br />
          to personalize your experience.
        </p>

        <div className="mt-7 flex flex-col gap-[14px]">

          <button
            onClick={onPlanningCouple}
            className="w-full bg-white border border-[#E0E0E0] rounded-[18px] px-4 py-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.07)] flex items-center gap-[14px] text-left transition-all hover:scale-[1.015] hover:shadow-md active:scale-[0.98]"
          >
            <img src={imageplanning} alt="" className="w-[68px] h-[68px] object-contain flex-shrink-0" />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#111]">Plan My Wedding</h3>
              <p className="mt-[3px] text-[13px] text-[#444] leading-[1.5]">
                Find trusted vendors and plan<br />your wedding.
              </p>
            </div>
          </button>

          <button
            onClick={onMarriedCouple}
            className="w-full bg-white border border-[#E0E0E0] rounded-[18px] px-4 py-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.07)] flex items-center gap-[14px] text-left transition-all hover:scale-[1.015] hover:shadow-md active:scale-[0.98]"
          >
            <img src={imagemarried} alt="" className="w-[68px] h-[68px] object-contain flex-shrink-0" />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#111]">Married Couples</h3>
              <p className="mt-[3px] text-[13px] text-[#444] leading-[1.5]">
                Share your wedding moments<br />and earn.
              </p>
            </div>
          </button>

  
          <div className="flex items-center gap-[10px] py-[2px]">
            <div className="flex-1 h-px bg-[#DADADA]" />
            <span className="text-[13px] text-[#999] font-medium">OR</span>
            <div className="flex-1 h-px bg-[#DADADA]" />
          </div>

          <button
            onClick={onVendor}
            className="w-full bg-white border border-[#E0E0E0] rounded-[18px] px-4 py-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.07)] flex items-center gap-[14px] text-left transition-all hover:scale-[1.015] hover:shadow-md active:scale-[0.98]"
          >
            <img src={imagevendor} alt="" className="w-[68px] h-[68px] object-contain flex-shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[15.5px] font-bold text-[#111]">I'm a Vendor</h3>
                <span className="border border-[#C73D3D] text-[#C73D3D] text-[11px] font-semibold px-[7px] py-[2px] rounded-[7px] leading-tight">
                  Business
                </span>
              </div>
              <p className="mt-[3px] text-[13px] text-[#444] leading-[1.5]">
                Show your services and get<br />bookings.
              </p>
            </div>
          </button>
        </div>
        <button
  onClick={close}
  className="absolute top-4 right-4"
>
  ✕
</button>
        <p className="mt-8 text-center text-[13.5px] font-medium text-[#777]">
          You can switch your role anytime.
        </p>
      </div>
    </div>
  );
}
