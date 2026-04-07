import { HStack, Heading, Spinner, Stack, Text } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { useReactTable, getCoreRowModel, ColumnDef } from "@tanstack/react-table";
import { Filter, FiltersApiResponse } from "../interfaces";
import Paginator from "../Shared/Paginator";
import DynamicFilters from "../Shared/Search";
import AddFilter from "./AddFilter";
import FiltersTable from "./FiltersTable";

const Filters = ({ exclude }: { exclude: boolean }) => {
  const [page, setPage] = useState(1);
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<Filter[] | null>(null);
  const [dataKeys, setDataKeys] = useState<string[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [queryParams, setQueryParams] = useState("");
  const [count, setCount] = useState(0);
  const cols = useMemo<ColumnDef<Filter>[]>(
    () => [
      {
        accessorKey: "id",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "servernames",
        cell: (props) => <span>{(props.getValue() as string[])?.join(" ")}</span>,
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "status",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "title",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "valid_until",
        cell: (props) => <span>{props.getValue() ? new Date(props.getValue() as string).toLocaleString() : "-"}</span>,
        footer: (props) => props.column.id,
      },
    ],
    []
  );

  const excludeCols = useMemo<ColumnDef<Filter>[]>(
    () => [
      {
        accessorKey: "id",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "servers",
        cell: (props) => <span>{(props.getValue() as string[])?.join(" ")}</span>,
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "title",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "valid_until",
        cell: (props) => <span>{props.getValue() ? new Date(props.getValue() as string).toLocaleString() : "-"}</span>,
        footer: (props) => props.column.id,
      },
    ],
    []
  );

  useEffect(() => {
    setData(null);
    setDataKeys([]);
    setQueryParams("");
  }, [exclude]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    setFetching(true);
    const fetchData = async (page: number = 0) => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/${exclude ? "excludefilters" : "filters"}/?page=${page}&${queryParams}`,
          { signal }
        );
        const json = await res.json();
        return json;
      } catch (error) {
        console.error("Error fetching data:", error);
        throw error; // Rethrow the error to handle it outside this function if needed
      }
    };

    fetchData(page)
      .then((result: FiltersApiResponse) => {
        if (result) {
          setTotalPages(result.total_pages);
          setCount(result.count);
          setData(result.results);
          setDataKeys((prev) => (!prev.length ? Object.keys(result.results[0]) : prev));
        }
        setFetching(false);
      })
      .catch(() => {
        setFetching(false);
      });

    // Cleanup function to cancel the fetch on component unmount or dependency change
    return () => abortController.abort();
  }, [page, queryParams, exclude]);

  const table = useReactTable({
    data: data || [],
    columns: exclude ? excludeCols : cols,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Stack flexGrow={1} px={16} gap={8}>
      {data ? (
        <>
          <HStack align={"center"} gap={8} justify={"space-between"}>
            <HStack gap={8}>
              <DynamicFilters dataKeys={dataKeys} setQueryParams={setQueryParams} />
              <Heading fontSize={"xl"}>{count} results</Heading>
            </HStack>
            <AddFilter exclude={exclude} />
          </HStack>
          <Stack>
            <FiltersTable exclude={exclude} table={table} />
          </Stack>

          <Paginator page={page} setPage={setPage} totalPages={totalPages} fetching={fetching} />
        </>
      ) : fetching ? (
        <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
          <Text>Fetching filters</Text>
          <Spinner />
        </Stack>
      ) : (
        <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
          <Text>No filters found</Text>
        </Stack>
      )}
    </Stack>
  );
};

export default Filters;
