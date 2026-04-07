import {
  Button,
  HStack,
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";
import { Table as TanstackTable, flexRender } from "@tanstack/react-table";
import { Filter } from "../interfaces";
import { Trash } from "@phosphor-icons/react";
import EditFilter from "./EditFilter";

const FiltersTable = ({ table, exclude }: { table: TanstackTable<Filter>; exclude: boolean }) => {
  const toast = useToast();
  const deleteFilter = async (id: number) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/${exclude ? "excludefilters" : "filters"}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: id }),
        credentials: "include",
      });

      if (response.status == 201) {
        toast({
          title: `Filter deleted!`,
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
  };
  return (
    <TableContainer>
      <Table variant={"striped"}>
        <Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Th position={"sticky"} top={0} key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </Th>
              ))}
              <Th>Actions</Th>
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row) => (
            <Tr height={"10px"} overflow={"hidden"} key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <Td key={cell.id}>
                  <Stack
                    overflowWrap={cell.column.id == "message" ? "anywhere" : "normal"}
                    whiteSpace={"pre-wrap"}
                    maxH={"100px"}
                    overflow={"auto"}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Stack>
                </Td>
              ))}
              <Td>
                <HStack justify={"center"} align={"center"}>
                  <EditFilter exclude={exclude} id={row.original.id} />
                  <Popover>
                    <PopoverTrigger>
                      <IconButton size={"sm"} colorScheme="red" aria-label="delete" icon={<Trash weight="fill" />} />
                    </PopoverTrigger>
                    <PopoverContent w={"fit-content"}>
                      <PopoverArrow />
                      <PopoverBody>
                        <HStack>
                          <Button>Annuler</Button>
                          <Button onClick={() => deleteFilter(row.original.id)} colorScheme="red">
                            Supprimer
                          </Button>
                        </HStack>
                      </PopoverBody>
                    </PopoverContent>
                  </Popover>
                </HStack>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default FiltersTable;
