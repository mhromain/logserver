import {
  HStack,
  Heading,
  Link,
  Spinner,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { BaseLog } from "../interfaces";
import { isNull } from "lodash";
import EditFilter from "../Filters/EditFilter";
import JsonViewer from "./JsonViewer";

const LogDetails = ({ mobile }: { mobile: boolean }) => {
  const { id } = useParams<{ id: string }>();
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<BaseLog>();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    setFetching(true);

    const fetchData = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/${mobile ? "mobilelogs" : "logs"}/${id}`, {
          signal,
        });

        const json = await res.json();
        return json;
      } catch (error) {
        console.error("Error fetching data:", error);
        throw error; // Rethrow the error to handle it outside this function if needed
      }
    };

    fetchData()
      .then((result: BaseLog) => {
        console.log(result as BaseLog);
        if (result) {
          setData(result);
          console.log(result);
        }
        setFetching(false);
      })
      .catch(() => {
        setFetching(false);
      });

    // Cleanup function to cancel the fetch on component unmount or dependency change
    return () => abortController.abort();
  }, [id]);

  const formatValue = (key: string, value: any) => {
    if (isNull(value) || value === "") return <Text>-</Text>;
    switch (key) {
      case "server":
        return (
          <Link
            colorScheme="blue"
            target="_blank"
            as={RouterLink}
            to={`https://srvrlist.apps.mhcomm.fr/home?short_name=${value}`}
          >
            {value}
          </Link>
        );
      case "logrule":
        return (
          <HStack>
            <Text>{value}</Text>
            <EditFilter id={parseInt(value)} fromLogs={true} />
          </HStack>
        );
      case "log_data":
        return <JsonViewer json={value} />;
      case "service_config":
        return <JsonViewer json={value} />;
      case "other_data":
        return <JsonViewer json={value} />;

      default:
        return <Text>{value}</Text>;
    }
  };

  return (
    <>
      {fetching ? (
        <Stack align={"center"} justify={"center"} flexGrow={1} gap={4}>
          <Text>Fetching log {id}</Text>
          <Spinner />
        </Stack>
      ) : (
        <Stack px={16}>
          <Heading fontSize={"3xl"}>
            {mobile ? "Mobile Log" : "Log"} {id}
          </Heading>
          <Stack>
            <TableContainer>
              <Table style={{ borderCollapse: "separate" }} className="server-table">
                <Tbody>
                  {data &&
                    Object.entries(data).map(([key, value]) => (
                      <Tr key={key}>
                        <Th py={2} bg={"gray.100"}>
                          {key}
                        </Th>
                        <Td py={2}>{formatValue(key, value)}</Td>
                      </Tr>
                    ))}
                </Tbody>
              </Table>
            </TableContainer>
          </Stack>
        </Stack>
      )}
    </>
  );
};

export default LogDetails;
