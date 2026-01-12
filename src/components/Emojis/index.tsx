import meh from "../../assets/meh.webp";
import rock from "../../assets/bulls-eye.webp";
import thumb from "../../assets/thumbs-up.webp";
import { Image, ImageProps } from "@chakra-ui/react";

interface Props {
  rating: number;
}

function Emojis({ rating }: Props) {
  if (rating < 3) return null;

  const emojisMap: { [key: number]: ImageProps } = {
    3: { src: meh, alt: "meh", boxSize: "30px" },
    4: { src: rock, alt: "recommended", boxSize: "35px" },
    5: { src: thumb, alt: "exceptional", boxSize: "35px" },
  };

  return <Image {...emojisMap[rating]} marginTop={1} />;
}

export default Emojis;
