import { Button, HStack, Stack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { linkGroups } from "./utils";

const Home = () => {
  const navigate = useNavigate();
  return (
    <Stack px={16} flexGrow={1} align={"center"} justify={"center"}>
      <Stack>
        {linkGroups.map((linkGroup, index) => (
          <HStack key={index}>
            {linkGroup.map((link, linkIndex) => (
              <Button
                onClick={() => navigate(link.link)}
                key={linkIndex}
                colorScheme={index === 0 ? "teal" : "gray"}
                w={300}
                p={16}
              >
                {link.text}
              </Button>
            ))}
          </HStack>
        ))}
      </Stack>
    </Stack>
  );
};

export default Home;
