import { Button } from "@chakra-ui/button";
import { Text } from "@chakra-ui/react";
import { useState } from "react";

interface Props {
  children: string;
}

const ExpandedText = ({ children }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const limit = 300;
  if (children.length <= limit) return children;
  const summary = expanded ? children : children.substring(0, limit) + " ... ";

  return (
    <Text>
      {summary}{" "}
      <Button
        size="xs"
        fontWeight="bold"
        onClick={() => setExpanded(!expanded)}
        colorScheme="yellow"
        marginLeft={2}
      >
        {expanded ? "Show Less" : "Read More"}
      </Button>
    </Text>
  );
};

export default ExpandedText;
