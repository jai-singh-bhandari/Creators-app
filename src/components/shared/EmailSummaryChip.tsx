
interface EmailSummaryChipProps {
  email: string;
  onEdit: () => void;
}

export function EmailSummaryChip({ email, onEdit }: EmailSummaryChipProps) {
  return (
    <div className="flex h-[56px] w-full items-center justify-between rounded-[10px] bg-[#F1F0EC] px-4">
      <span className="truncate text-[14.5px] font-normal text-[#18171D]">{email}</span>
      <button
        type="button"
        onClick={onEdit}
        className="ml-3 shrink-0 text-[14px] font-semibold text-[#18171D] hover:underline"
      >
        Edit
      </button>
    </div>
  );
}
