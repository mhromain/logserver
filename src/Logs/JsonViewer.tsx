import { Button, HStack, Link, Stack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useState } from "react";
import { JsonViewer as Viewer } from "@textea/json-viewer";

const JsonViewer = ({ json }: { json: any }) => {
  const [view, setView] = useState(false);

  return (
    <>
      <Stack>
        <HStack>
          <Button
            size={"xs"}
            rounded="sm"
            colorScheme="teal"
            onClick={(e) => {
              setView((v) => !v);
              e.stopPropagation();
            }}
          >
            {view ? "Hide" : "Show Json"}
          </Button>
          {json.details_url && (
            <Link as={RouterLink} color={"blue"} to={json?.details_url} target="_blank">
              Link
            </Link>
          )}
        </HStack>
        {/* <Text overflowWrap={'anywhere'} hidden={!view}>{JSON.stringify(json)}</Text> */}
        {view && (
          <Viewer
            value={json}
            theme={"light"}
            style={{ background: "none", fontFamily: "Outfit", fontSize: 14 }}
            rootName={false}
            displayDataTypes={false}
          />
        )}
      </Stack>
    </>
  );
};

export default JsonViewer;
