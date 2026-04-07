import { HStack, Heading, Spinner, Stack, Text } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { useReactTable, getCoreRowModel, ColumnDef } from "@tanstack/react-table";
import { BaseLog, LogApiResponse } from "../interfaces";
import Paginator from "../Shared/Paginator";
import LogsTable from "./LogsTable";
import DynamicFilters from "../Shared/Search";
import EditFilter from "../Filters/EditFilter";
import { Outlet } from "react-router-dom";

const Logs = ({ mobile }: { mobile: boolean }) => {
  const [page, setPage] = useState(1);
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<BaseLog[] | null>(null);
  const [dataKeys, setDataKeys] = useState<string[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [queryParams, setQueryParams] = useState("");
  const [count, setCount] = useState(0);
  const mobileCols = useMemo<ColumnDef<BaseLog>[]>(
    () => [
      {
        accessorKey: "id",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "created",
        cell: (props) => <span>{new Date(props.getValue() as string).toLocaleString()}</span>,
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "function",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "message",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "appVersion",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
    ],
    []
  );
  const cols = useMemo<ColumnDef<BaseLog>[]>(
    () => [
      {
        accessorKey: "server",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "created",
        cell: (props) => <span>{new Date(props.getValue() as string).toLocaleString()}</span>,
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "service",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "message",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "logrule",
        cell: (props) => (
          <HStack>
            <Text>{(props.getValue() as number)?.toString()}</Text>
            <EditFilter exclude={false} id={props.getValue() as number} fromLogs={true} />
          </HStack>
        ),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "name",
        cell: (info) => info.getValue(),
        footer: (props) => props.column.id,
      },
    ],
    []
  );

  useEffect(() => {
    setData(null);
    setDataKeys([]);
    setQueryParams("");
  }, [mobile]);

  useEffect(() => {
    setPage(1);
  }, [queryParams, setPage]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    console.log("hey");

    setFetching(true);

    const fetchData = async (page: number = 0) => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/${mobile ? "mobilelogs" : "logs"}/?page=${page}&${queryParams}`,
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
      .then((result: LogApiResponse) => {
        if (result?.results) {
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
  }, [page, queryParams, mobile, setFetching]);

  const table = useReactTable({
    data: data || [],
    columns: mobile ? mobileCols : cols,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <Stack flexGrow={1} px={16} gap={8}>
        {data ? (
          <>
            <HStack align={"center"} gap={8}>
              <DynamicFilters dataKeys={dataKeys} setQueryParams={setQueryParams} />
              <Heading fontSize={"xl"}>{count} results</Heading>
            </HStack>
            <Stack>
              <LogsTable table={table} mobile={mobile} />
            </Stack>

            <Paginator page={page} setPage={setPage} totalPages={totalPages} fetching={fetching} />
          </>
        ) : fetching ? (
          <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
            <Text>Fetching logs</Text>
            <Spinner />
          </Stack>
        ) : (
          <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
            <Text>No logs found</Text>
          </Stack>
        )}
      </Stack>
      <Outlet />
    </>
  );
};

export default Logs;
