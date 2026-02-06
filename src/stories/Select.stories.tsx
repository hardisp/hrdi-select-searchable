import "./select.css";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectDropdown
} from "@lib";
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "SearchableSelect/Basic",
};

export default meta;

type SelectStoryArgs = {
  multiple: boolean;
  searchable: boolean;
  markMatchKeyword: boolean;
  searchPosition: "top" | "bottom";
  options: { value: string; label: string }[];
};

export const Playground: StoryObj<SelectStoryArgs> = {
  args: {
    multiple: false,
    searchable: false,
    markMatchKeyword: false,
    searchPosition: "top",
    options: [
      { value: "1", label: "Apple" },
      { value: "2", label: "Banana" },
      { value: "3", label: "Orange" },
      { value: "4", label: "Mango" },
    ],
  },

  render: (args) => {
    const [value, setValue] = useState<
      SelectStoryArgs["options"] | SelectStoryArgs["options"][number]
    >(args.multiple ? [] : args.options[0]);

    return (
      <SelectRoot
        options={args.options}
        multiple={args.multiple}
        searchable={args.searchable}
        value={value}
        onChange={setValue}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>

        <SelectDropdown searchPosition={args.searchPosition}>
          {/* {args.options.map((opt, i) => (
            <SelectOption markOnSearch={args.markMatchKeyword} key={opt.value} option={opt} index={i} />
          ))} */}
        </SelectDropdown>
      </SelectRoot>
    );
  },
};
