import { useState } from "react";
import { Modal, inputCls } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@/context/NavigationContext";
import { useToast } from "@/context/ToastContext";

export function AccessRequestModal() {
  const { requestModalOpen, closeAccessRequest } = useAuth();
  const { view } = useNavigation();
  const { pushToast } = useToast();
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);

  const pageLabel =
    view === "admin-apps"
      ? "App Management (Editor)"
      : "Restricted page";

  const handleSubmit = async () => {
    if (reason.trim().length < 4) {
      pushToast(
        "error",
        "Add a line about what you need",
        "One sentence is enough — an admin reviews every request."
      );
      return;
    }
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    setBusy(false);
    setReason("");
    closeAccessRequest();
    pushToast(
      "success",
      "Access request sent",
      "An admin will review it in Access Management. You'll hear back once Okta groups are updated."
    );
  };

  return (
    <Modal
      open={requestModalOpen}
      onClose={closeAccessRequest}
      title="Request access"
      subtitle="Your request goes to the security-admins. Access is granted by updating your Okta group — no passwords involved."
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="req-page" className="mb-1.5 block text-[13px] font-semibold text-white/90 light:text-slate-800">
            Page you tried to open
          </label>
          <input
            id="req-page"
            readOnly
            value={pageLabel}
            className={`${inputCls} bg-white/[0.02] text-white/55 light:bg-slate-50 light:text-slate-500`}
          />
        </div>
        <div>
          <label htmlFor="req-why" className="mb-1.5 block text-[13px] font-semibold text-white/90 light:text-slate-800">
            What do you need it for?
          </label>
          <textarea
            id="req-why"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            autoFocus
            placeholder="e.g. I own the Code Scanning entry and need to update its owner…"
            className={`${inputCls} resize-none`}
          />
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            onClick={closeAccessRequest}
            className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/[0.05] light:border-slate-300 light:text-slate-700 light:hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={busy}
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black hover:bg-white/90 disabled:opacity-60 light:bg-slate-900 light:text-white light:hover:bg-slate-800"
          >
            {busy ? "Sending…" : "Send request"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
