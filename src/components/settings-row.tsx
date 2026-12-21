import { Button } from "@/components/ui/button";

export function SettingsRow({
  label,
  value,
  note,
  actionLabel = "Edit",
  editing = false,
  onEdit,
  children,
}: {
  label: string;
  value: React.ReactNode;
  note?: string;
  actionLabel?: string;
  editing?: boolean;
  onEdit?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="py-5">
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0">
          <p className="text-muted-foreground">{label}</p>
          {!editing && <div className="mt-0.5 truncate font-medium">{value}</div>}
        </div>
        {note && <span className="text-muted-foreground shrink-0">{note}</span>}
        {onEdit && !editing && (
          <button
            type="button"
            onClick={onEdit}
            className="text-primary shrink-0 font-medium underline-offset-4 hover:underline"
          >
            {actionLabel}
          </button>
        )}
      </div>
      {editing && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function FormActions({
  onSave,
  onCancel,
  pending,
}: {
  onSave: () => void;
  onCancel: () => void;
  pending: boolean;
}) {
  return (
    <div className="mt-6 flex items-center gap-6">
      <Button type="button" onClick={onSave} disabled={pending}>
        {pending ? "Saving..." : "Save"}
      </Button>
      <button
        type="button"
        onClick={onCancel}
        className="text-muted-foreground hover:text-foreground font-medium transition-colors"
      >
        Cancel
      </button>
    </div>
  );
}
