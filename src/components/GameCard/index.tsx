import { Card, CardBody, Heading, HStack, Image } from "@chakra-ui/react";

import PlatformIconsList from "../PlatfomIconsList";
import CriticScore from "../CriticScore";
import getCropImage from "../../services/image-url";
import Emojis from "../Emojis";
import { Link } from "react-router-dom";
import { Games } from "../../Entities/Games";

interface Props {
  game: Games;
}

function GameCard({ game }: Props) {
  return (
    <Card>
      <Image src={getCropImage(game.background_image)} />
      <CardBody>
        <HStack justifyContent={"space-between"} marginBottom={3}>
          <PlatformIconsList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
        <Heading fontSize={"3xl"}>
          <Link to={`/games/${game.slug}`}>{game.name}</Link>
          <Emojis rating={game.rating_top} />
        </Heading>
      </CardBody>
    </Card>
  );
}

export default GameCard;
