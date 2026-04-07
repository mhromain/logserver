import { HStack, Stack } from "@chakra-ui/react";
import { DateInput, ListInput, SelectInput, TextAreaInput, TextInput } from "./FormElements";
import { Filter } from "../interfaces";

const FormFields = ({ exclude, defaultValues }: { exclude?: boolean; defaultValues?: Filter }) => {
  return (
    <>
      {exclude ? (
        <Stack gap={4}>
          <TextInput label="title" defaultValues={defaultValues} />
          <TextAreaInput label="comments" defaultValues={defaultValues} />
          <DateInput label="valid_until" defaultValues={defaultValues} />
          <HStack gap={4} align={"start"}>
            <Stack gap={4} align={"start"} justify={"start"} flex={1}>
              <TextInput label="pathname" defaultValues={defaultValues} />
              <TextInput label="lineno" defaultValues={defaultValues} />
              <TextInput label="msg_rex" defaultValues={defaultValues} />
              <ListInput label="servers" defaultValues={defaultValues} />
            </Stack>
            <Stack gap={4} flex={1}>
              <TextInput label="service" defaultValues={defaultValues} />
              <TextInput label="module" defaultValues={defaultValues} />
              <TextInput label="name" defaultValues={defaultValues} />
              <ListInput label="ignore_for" defaultValues={defaultValues} />
            </Stack>
          </HStack>
        </Stack>
      ) : (
        <Stack gap={4}>
          <TextInput label="title" defaultValues={defaultValues} />
          <TextAreaInput label="comments" defaultValues={defaultValues} />
          <HStack gap={4} align={"start"}>
            <Stack gap={4} align={"start"} justify={"start"} flex={1}>
              <TextInput label="taigaid" defaultValues={defaultValues} />
              <TextInput label="pathname" defaultValues={defaultValues} />
              <TextInput label="lineno" defaultValues={defaultValues} />
              <DateInput label="valid_until" defaultValues={defaultValues} />
              <SelectInput
                label="status"
                values={["NEW", "ACCEPTED", "IN PROGRESS", "FIXED", "CLOSED"]}
                defaultValues={defaultValues}
              />
              <ListInput label="servernames" defaultValues={defaultValues} />
            </Stack>
            <Stack gap={4} flex={1}>
              <TextInput label="service" defaultValues={defaultValues} />
              <TextInput label="module" defaultValues={defaultValues} />
              <TextInput label="name" defaultValues={defaultValues} />
              <TextInput label="msg_rex" defaultValues={defaultValues} />
              <SelectInput label="send_to_client" values={["true", "false"]} defaultValues={defaultValues} />
              <ListInput label="ignore_for" defaultValues={defaultValues} />
            </Stack>
          </HStack>
        </Stack>
      )}
    </>
  );
};

export default FormFields;
