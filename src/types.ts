
export type SelectOptionProps = {
  value: string;
  label: string;
};

export type UseSelectProps = {
  options: SelectOptionProps[];
  value?: SelectOptionProps | SelectOptionProps[];
  multiple?: boolean;
  searchable?: boolean;
  filterFn?: (opt: SelectOptionProps, search: string) => boolean;
  onChange: (value: SelectOptionProps | SelectOptionProps[]) => void;
};
