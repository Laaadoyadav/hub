import type { AppEntry, CreateAppInput, UpdateAppInput } from "@/types";
import { Modal } from "@/components/ui";
import { AppEditorForm } from "@/features/admin/AppEditorForm";
import { PRESET_PLATFORMS } from "@/features/admin/appAppearance";

interface AppFormModalProps {
  open: boolean;
  editing: AppEntry | null;
  onClose: () => void;
  onCreate: (input: CreateAppInput) => Promise<boolean>;
  onUpdate: (id: string, input: UpdateAppInput) => Promise<boolean>;
}

export function AppFormModal({ open, editing, onClose, onCreate, onUpdate }: AppFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      wide
      title={editing ? `Edit “${editing.name}”` : "Add application / agent"}
      subtitle="Changes appear on the landing page immediately — no code change needed."
    >
      <AppEditorForm
        editing={editing}
        platformOptions={PRESET_PLATFORMS}
        onCancelEdit={onClose}
        onCreate={async (input) => {
          const ok = await onCreate(input);
          if (ok) onClose();
          return ok;
        }}
        onUpdate={async (id, input) => {
          const ok = await onUpdate(id, input);
          if (ok) onClose();
          return ok;
        }}
      />
    </Modal>
  );
}
