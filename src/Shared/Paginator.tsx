import {
  Button,
  HStack,
  Input,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
  Stack,
} from "@chakra-ui/react";
import { SetStateAction } from "react";
import {
  FastForward,
  Rewind,
  SkipBack,
  SkipForward,
} from "@phosphor-icons/react";

interface PaginatorProps {
  page: number;
  setPage: React.Dispatch<SetStateAction<number>>;
  totalPages: number;
  fetching: boolean;
}

const Paginator: React.FC<PaginatorProps> = ({
  page,
  setPage,
  totalPages,
}) => {
  return (
    <Stack flexGrow={1} justify={"end"} align={"center"}>
      <HStack>
        <Button
          colorScheme="teal"
          flexShrink={0}
          leftIcon={<SkipBack weight="fill" />}
          onClick={() => setPage(1)}>
          First
        </Button>
        <Button
          flexShrink={0}
          leftIcon={<Rewind weight="fill" />}
          colorScheme="teal"
          onClick={() => setPage((p) => p - 1)}
          isDisabled={page == 1}>
          Previous
        </Button>
        <HStack>
          <InputGroup>
            <InputLeftAddon>Page</InputLeftAddon>
            <Input
              value={page}
              type="number"
              w={"8ch"}
              onChange={(e) => setPage(parseInt(e.target.value))}
            />
            <InputRightAddon>/ {totalPages}</InputRightAddon>
          </InputGroup>
        </HStack>
        <Button
          flexShrink={0}
          rightIcon={<FastForward weight="fill" />}
          colorScheme="teal"
          onClick={() => setPage((p) => p + 1)}
          isDisabled={page == totalPages}>
          Next
        </Button>
        <Button
          colorScheme="teal"
          flexShrink={0}
          rightIcon={<SkipForward weight="fill" />}
          onClick={() => setPage(totalPages)}>
          Last
        </Button>
      </HStack>
    </Stack>
  );
};

export default Paginator;
