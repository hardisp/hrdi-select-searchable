import { highlightText } from "@lib/utils/highlightText";
import { useMemo } from "react";

import { useSelectContext } from "../hooks/useSelectContext";

import type { SelectOptionProps } from "../types";

export function SelectOption({
  option,
  index,
  markOnSearch = false,
}: {
  option: SelectOptionProps;
  index: number;
  markOnSearch?: boolean;
}) {
  const { select, isSelected, highlightedIndex, setHighlightedIndex, search } =
    useSelectContext();

  const selected = useMemo(() => isSelected(option), [isSelected, option]);
  const highlighted = useMemo(
    () => highlightedIndex === index,
    [highlightedIndex, index],
  );

  const parts = useMemo(
    () => highlightText(option.label, search),
    [option.label, search],
  );

  return (
    <div
      id={`select-option-${index}`}
      role="option"
      aria-selected={selected}
      data-highlighted={highlighted}
      onMouseEnter={() => setHighlightedIndex(index)}
      onClick={() => select(option)}
      className="hrdi-select-option"
    >
      {markOnSearch ? parts.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <mark key={i}>{part.match}</mark>
        ),
      ) : option.label}
    </div>
  );
}
