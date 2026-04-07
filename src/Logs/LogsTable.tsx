import { Stack, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react";
import { Table as TanstackTable, flexRender } from "@tanstack/react-table";
import { BaseLog } from "../interfaces";

const LogsTable = ({ table, mobile }: { table: TanstackTable<BaseLog>; mobile: boolean }) => {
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
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row) => (
            <Tr
              onDoubleClick={() => window.open(`/${mobile ? "mobile" : "logs"}/${row.original.id}`, "_blank")}
              height={"10px"}
              overflow={"hidden"}
              key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <Td key={cell.id}>
                  <Stack
                    overflowWrap={["message"].includes(cell.column.id) ? "anywhere" : "normal"}
                    // cursor={["message"].includes(cell.column.id) ? "pointer" : "unset"}
                    whiteSpace={"pre-wrap"}
                    maxH={"100px"}
                    overflow={"auto"}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Stack>
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default LogsTable;
