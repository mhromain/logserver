import { FormControl, FormHelperText, FormLabel, Input, Select, Textarea } from "@chakra-ui/react";
import { Filter } from "../interfaces";

export const TextInput = ({ label, defaultValues }: { label: string; defaultValues?: Filter }) => {
  const defaultValue = defaultValues?.[label]?.toString();
  return (
    <FormControl isRequired={label === "title"}>
      <FormLabel>{label}</FormLabel>
      <Input defaultValue={defaultValue} name={label} type="text" />
    </FormControl>
  );
};
export const TextAreaInput = ({ label, defaultValues }: { label: string; defaultValues?: Filter }) => {
  const defaultValue = defaultValues?.[label]?.toString();

  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Textarea defaultValue={defaultValue} name={label} />
    </FormControl>
  );
};

export const SelectInput = ({
  label,
  values,
  defaultValues,
}: {
  label: string;
  values: string[];
  defaultValues?: Filter;
}) => {
  const defaultValue = defaultValues?.[label]?.toString();
  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Select defaultValue={defaultValue} name={label} placeholder="-">
        {values?.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </Select>
    </FormControl>
  );
};

export const ListInput = ({ label, defaultValues }: { label: string; defaultValues?: Filter }) => {
  const defaultValue = Array.isArray(defaultValues?.[label]) ? defaultValues?.[label] : [];

  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Input defaultValue={defaultValue.join(" ")} name={label} type="text" />
      <FormHelperText>Separated by spaces</FormHelperText>
    </FormControl>
  );
};

export const DateInput = ({ label, defaultValues }: { label: string; defaultValues?: Filter }) => {
  const defaultValue = defaultValues?.[label]?.toString();
  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Input defaultValue={defaultValue} name={label} type="date" />
    </FormControl>
  );
};
