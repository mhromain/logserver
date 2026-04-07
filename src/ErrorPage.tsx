import { useRouteError } from "react-router-dom";
import { Heading, Stack, Text } from "@chakra-ui/react";

export default function ErrorPage() {
  const error: any = useRouteError();
  console.error(error);

  return (
    <Stack w={"full"} align={"center"} justify={"center"}>
      <Heading>Oops</Heading>
      <Text>Sorry, an unexpected error has occurred.</Text>
      <Text fontStyle={"italic"}>{error.statusText || error.message}</Text>
    </Stack>
  );
}
