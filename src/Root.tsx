import { Button, HStack, Stack, Link } from "@chakra-ui/react";
import { Link as RouterLink, Outlet, useNavigate } from "react-router-dom";
import { linkGroups } from "./utils";
const Root = () => {
  const navigate = useNavigate();

  return (
    <Stack gap={8} flexGrow={1}>
      <HStack gap={16} py={4} px={16} align={"center"}>
        <Link fontWeight={900} as={RouterLink} to={"/"}>
          LogServer
        </Link>
        <HStack gap={2}>
          {linkGroups.flat().map((link, i) => (
            <Button key={i} onClick={() => navigate(link.link)} variant={"ghost"}>
              {link.text}
            </Button>
          ))}
        </HStack>
      </HStack>
      <Stack flexGrow={1} pb={6}>
        <Outlet />
      </Stack>
    </Stack>
  );
};

export default Root;
