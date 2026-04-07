import { PencilSimple } from "@phosphor-icons/react";
import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Button,
  useDisclosure,
  Stack,
  IconButton,
  useToast,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { FormEvent, useEffect, useState } from "react";
import { Filter } from "../interfaces";
import FormFields from "./FormFields";

const EditFilter = ({ id, fromLogs = false, exclude }: { id?: number; fromLogs?: boolean; exclude?: boolean }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [submitting, setSubmitting] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [defaultValues, setDefaultValues] = useState<Filter>();

  const toast = useToast();

  useEffect(() => {
    if (!isOpen || !id) return;
    const abortController = new AbortController();
    const signal = abortController.signal;
    setFetching(true);
    const fetchData = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/filters/${id}`, { signal });
        const json = await res.json();
        return json;
      } catch (error) {
        console.error("Error fetching data:", error);
        throw error; // Rethrow the error to handle it outside this function if needed
      }
    };

    fetchData()
      .then((result: Filter) => {
        if (result) {
          setDefaultValues(result);
        }
        setFetching(false);
      })
      .catch(() => {
        setFetching(false);
      });
    return () => abortController.abort();
  }, [id, isOpen]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(data);
    if (typeof values["ignore_for"] == "string") values["ignore_for"] = JSON.stringify(values["ignore_for"].split(" "));
    if (typeof values["servernames"] == "string")
      values["servernames"] = JSON.stringify(values["servernames"].split(" "));
    if (typeof values["servers"] == "string") values["servers"] = JSON.stringify(values["servers"].split(" "));

    let toSend = new FormData();
    Object.keys(values).forEach((key) => {
      if (values[key]) {
        toSend.append(key, values[key]);
      }
    });

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/${exclude ? "excludefilters" : "filters"}/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, title: "test" }),
        credentials: "include",
      });

      if (response.status == 201) {
        onClose();
        toast({
          title: `Filter modified!`,
          status: "success",
        });
      } else {
        toast({
          title: `Error`,
          description: response.statusText,
          status: "error",
        });
      }
    } catch (error) {
      console.error(error);
    }

    setSubmitting(false);
  };

  return (
    <>
      <IconButton
        size={fromLogs ? "xs" : "sm"}
        colorScheme="teal"
        aria-label="delete"
        icon={<PencilSimple weight="fill" />}
        onClick={onOpen}
      />

      <Drawer placement="right" onClose={onClose} isOpen={isOpen} size={"lg"}>
        <DrawerOverlay />
        <form onSubmit={submit}>
          <DrawerContent>
            <DrawerCloseButton />
            <DrawerHeader>Edit filter {id}</DrawerHeader>
            <DrawerBody>
              {fetching ? (
                <>
                  <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
                    <Text>Fetching filter values</Text>
                    <Spinner />
                  </Stack>
                </>
              ) : (
                <FormFields exclude={exclude} defaultValues={defaultValues} />
              )}
            </DrawerBody>
            <DrawerFooter>
              <Button variant="outline" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button isDisabled={submitting || fetching} colorScheme="teal" type="submit">
                Save
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </form>
      </Drawer>
    </>
  );
};

export default EditFilter;
