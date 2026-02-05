import "./select.css";

import type { Meta, StoryObj } from "@storybook/react";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectDropdown,
  SelectSearch,
  SelectOption,
  type SelectOptionProps,
} from "@lib";
import { useState } from "react";

const meta: Meta = {
  title: "SearchableSelect/Basic",
};

export default meta;

type Story = StoryObj;

const options = [
  { value: "1", label: "Apple" },
  { value: "2", label: "Banana" },
  { value: "3", label: "Orange" },
  { value: "4", label: "Mango" },
];

export const SingleSelect: Story = {
  render: () => {
    // const [value, setValue] = useState(options[0]);
    const [value, setValue] = useState<
      SelectOptionProps | SelectOptionProps[] | undefined
    >(undefined);

    return (
      <SelectRoot options={options} value={value} onChange={setValue}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>

        <SelectDropdown>
          {options.map((opt, i) => (
            <SelectOption key={opt.value} option={opt} index={i} />
          ))}
        </SelectDropdown>
      </SelectRoot>
    );
  },
};

export const MultiSelectWithSearch: Story = {
  render: () => {
    // const [value, setValue] = useState<typeof options>([]);
    const [value, setValue] = useState<
      SelectOptionProps | SelectOptionProps[] | undefined
    >(undefined);

    return (
      <SelectRoot
        options={options}
        value={value}
        onChange={setValue}
        multiple
        searchable
      >
        <SelectTrigger>
          <SelectValue placeholder="Select fruits..." />
        </SelectTrigger>

        <SelectDropdown>
          <SelectSearch />
          {options.map((opt, i) => (
            <SelectOption key={opt.value} option={opt} index={i} />
          ))}
        </SelectDropdown>
      </SelectRoot>
    );
  },
};
