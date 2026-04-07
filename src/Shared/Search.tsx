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
  Input,
  Stack,
} from "@chakra-ui/react";
import { FadersHorizontal } from "@phosphor-icons/react";
import { SetStateAction, useEffect, useState } from "react";
const DynamicFilters = ({
  dataKeys,
  setQueryParams,
}: {
  dataKeys: string[];
  setQueryParams: React.Dispatch<SetStateAction<string>>;
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [inputValues, setInputValues] = useState<{
    [key: string]: string;
  }>({});

  useEffect(() => {
    if (!dataKeys.length) return;
    setInputValues(getInitialValues(dataKeys));
  }, [dataKeys]);

  const getInitialValues = (dataKeys: string[]) => {
    const initialValues: { [key: string]: string } = {};

    dataKeys.forEach((key) => {
      initialValues[key] = "";
    });

    return initialValues;
  };

  const handleInputChange = (key: string, value: string) => {
    setInputValues((prevValues) => ({ ...prevValues, [key]: value }));
  };

  const constructURL = () => {
    const queryParams = Object.entries(inputValues)
      .filter(([_, value]) => value !== undefined && value !== null && value !== "")
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`)
      .join("&");

    setQueryParams(queryParams);
  };

  const clear = () => {
    setInputValues(getInitialValues(dataKeys));
    setQueryParams("");
  };

  return (
    <>
      <Button leftIcon={<FadersHorizontal weight="fill" />} colorScheme="teal" onClick={onOpen}>
        Search
      </Button>
      <Drawer placement="left" onClose={onClose} isOpen={isOpen} size={"sm"}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Search</DrawerHeader>
          <DrawerBody>
            <Stack>
              {dataKeys?.map((key) => (
                <Input
                  type={key == "date" ? "date" : "text"}
                  key={key}
                  placeholder={key}
                  value={inputValues[key]}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                />
              ))}
            </Stack>
          </DrawerBody>
          <DrawerFooter>
            <Button variant="outline" mr={3} onClick={clear}>
              Clear
            </Button>
            <Button
              colorScheme="teal"
              onClick={() => {
                constructURL();
                onClose();
              }}>
              Save
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default DynamicFilters;
