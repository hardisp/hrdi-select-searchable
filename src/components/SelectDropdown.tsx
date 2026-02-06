import { useCallback, useId, useMemo } from "react";

import { useSelectContext } from "../hooks/useSelectContext";

import { Portal } from "./Portal";
import { SelectOption } from "./SelectOption";
import { SelectSearch } from "./SelectSearch";

import type { SelectOptionProps } from "@lib/types";

type SelectSearchProps = {
  clearIcon?: React.ReactNode;
  searchIcon?: React.ReactNode;
  clear?: boolean;
  markOnSearch?: boolean;
};

export function SelectDropdown({
  // children,
  portal = true,
  searchPosition = "top",
  searchOptions,
  options,
}: {
  // children?: ReactNode;
  portal?: boolean;
  searchPosition?: "top" | "bottom";
  searchOptions?: SelectSearchProps;
  options?: SelectOptionProps[];
}) {
  const { isOpen, floatingRef, floatingStyles, searchable } =
    useSelectContext();
  const listboxId = useId();
  const optionsComponent = useMemo(() => {
    return options?.map((opt, i) => (
      <SelectOption
        markOnSearch={searchOptions?.markOnSearch}
        key={opt.value}
        option={opt}
        index={i}
      />
    ));
  }, [options, searchOptions?.markOnSearch]);

  const ChildrenComponent = useCallback(
    (props: SelectSearchProps) => {
      if (!searchable) {
        return <>{optionsComponent}</>;
      }
      return (
        <>
          {searchPosition === "top" && <SelectSearch {...props} />}
          {optionsComponent}
          {searchPosition === "bottom" && <SelectSearch {...props} />}
        </>
      );
    },
    [searchable, searchPosition, optionsComponent],
  );

  const content = useMemo(() => {
    return (
      <div
        ref={floatingRef}
        style={floatingStyles}
        className="hrdi-select-dropdown"
        role="listbox"
        id={listboxId}
      >
        <ChildrenComponent {...(searchOptions ?? {})} />
      </div>
    );
  }, [
    floatingRef,
    floatingStyles,
    listboxId,
    ChildrenComponent,
    searchOptions,
  ]);

  if (!isOpen) return null;

  return portal ? <Portal>{content}</Portal> : content;
}
