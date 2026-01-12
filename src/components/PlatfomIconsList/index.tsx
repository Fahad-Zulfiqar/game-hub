import {
  FaWindows,
  FaApple,
  FaPlaystation,
  FaLinux,
  FaXbox,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";

import { HStack, Icon } from "@chakra-ui/react";
import { Platform } from "../../Entities/Platform";
import { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

function PlatformIconsList({ platforms }: Props) {
  const iconsMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiNintendo,
    ios: MdPhoneIphone,
    web: BsGlobe,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
  };

  return (
    <HStack marginY={1}>
      {platforms.map((platform) => (
        // <Text key={platform.id}>{platform.name}</Text>
        <Icon
          key={platform.id}
          as={iconsMap[platform.slug]}
          color="gray.500"
          fontSize="20px"
        />
      ))}
    </HStack>
  );
}

export default PlatformIconsList;
