"use client";

import { useState, type ReactNode } from "react";
import { Smartphone } from "lucide-react";
import SuccessModal from "@/components/SuccessModal";

const storeNames = { ios: "the App Store", android: "Google Play" };

// The 99 Crib app is not in the stores yet, so the download buttons explain that instead of
// opening a store page. When it launches, turn these back into links:
// App Store https://apps.apple.com/ng/app/99crib/id6737815547
// Google Play https://play.google.com/store/apps/details?id=com.thinkcodedevs.crib
export default function AppDownloadButton({ store, className, children }: { store: keyof typeof storeNames; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className={`cursor-pointer ${className}`}>
        {children}
      </button>
      <SuccessModal
        open={open}
        onClose={() => setOpen(false)}
        icon={<Smartphone aria-hidden="true" size={30} strokeWidth={2} />}
        title="The app is coming soon"
        message={`The 99 Crib app will be on ${storeNames[store]} soon. Until then, you can book any room through WhatsApp using the Book now button on its listing page.`}
      />
    </>
  );
}
