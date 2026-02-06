import { useSelectContext } from "../hooks/useSelectContext";

export function SelectValue({
  placeholder = "Select...",
  closeIcon,
}: {
  placeholder?: string;
  closeIcon?: React.ReactNode;
}) {
  const { selected, remove } = useSelectContext();

  if (selected.length === 0) {
    return <span>{placeholder}</span>;
  }

  return (
    <div className="hrdi-select-value-container">
      {selected.map((opt) => (
        <span key={opt.value} className="hrdi-select-value-selected-item">
          <span className="hrdi-select-value-label">{opt.label}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              remove(opt);
            }}
            className="hrdi-select-value-btn-remove"
          >
            <span className="hrdi-select-value-btn-remove-icon">
              {closeIcon || "×"}
            </span>
          </button>
        </span>
      ))}
    </div>
  );
}
