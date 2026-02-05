import { useContext } from "react";

import { SelectContext, type SelectContextValue } from "../context/selectContext";


export function useSelectContext() {
    const ctx = useContext(SelectContext);
    if (!ctx) {
        throw new Error("Select components must be inside <SelectRoot>");
    }
    return ctx as SelectContextValue;
}
 
