import { Plus } from "@phosphor-icons/react";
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
  useToast,
} from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import FormFields from "./FormFields";

const AddFilter = ({ exclude }: { exclude: boolean }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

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
        body: JSON.stringify({ title: "test" }),
        credentials: "include",
      });

      if (response.status == 201) {
        const res = await response.json();
        onClose();
        toast({
          title: `New filter created ! (ID : ${res?.id})`,
          status: "success",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
      } else {
        toast({
          title: `Error`,
          description: response.statusText,
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
      }
    } catch (error) {
      console.error(error);
    }

    setSubmitting(false);
  };

  return (
    <>
      <Button leftIcon={<Plus weight="fill" />} colorScheme="teal" onClick={onOpen}>
        New filter
      </Button>
      <Drawer placement="right" onClose={onClose} isOpen={isOpen} size={"lg"}>
        <DrawerOverlay />
        <form onSubmit={submit}>
          <DrawerContent>
            <DrawerCloseButton />
            <DrawerHeader>Create new filter</DrawerHeader>
            <DrawerBody>
              <FormFields exclude={exclude} />
            </DrawerBody>
            <DrawerFooter>
              <Button variant="outline" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button isDisabled={submitting} colorScheme="teal" type="submit">
                Save
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </form>
      </Drawer>
    </>
  );
};

export default AddFilter;
