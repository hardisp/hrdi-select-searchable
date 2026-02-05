import { SelectContext, type SelectContextValue } from "../context/selectContext";

export function SelectProvider({
  value,
  children,
}: {
  value: SelectContextValue;
  children: React.ReactNode;
}) {
  return (
    <SelectContext.Provider value={value}>
      {children}
    </SelectContext.Provider>
  );
}
