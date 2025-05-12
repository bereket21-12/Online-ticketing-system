import React from "react";
import Select from "react-select";

type MultiSelectProps = {
  options: { label: string; value: string }[];
  value: string[];
  onChange: (value: string[]) => void;
};

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  value,
  onChange,
}) => {
  const handleChange = (selectedOptions: any) => {
    onChange(
      selectedOptions ? selectedOptions.map((option: any) => option.value) : []
    );
  };

  return (
    <Select
      isMulti
      options={options}
      value={options.filter((option) => value?.includes(option.value))}
      onChange={handleChange}
    />
  );
};
