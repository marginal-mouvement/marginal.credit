import { DollarSign, Gift } from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@marginal.credit/ui/item.tsx";
import { Badge } from "@marginal.credit/ui/badge.tsx";

interface ProductProps {
  amount: number;
  name: string;
  offer: "reward" | "sale";
  image: string;
}

export const Product = ({ image, amount, name, offer }: ProductProps) => {
  void offer;

  return (
    <Item variant="outline">
      <ItemMedia variant="image">
        <img src={image} alt={name} className="object-contain" />
        {/*<Avatar>*/}
        {/*  <AvatarImage src={image} className="grayscale" />*/}
        {/*</Avatar>*/}
      </ItemMedia>
      <ItemContent className="gap-1">
        <ItemTitle>{name}</ItemTitle>
      </ItemContent>
      <ItemActions>
        <Badge>
          {offer === "reward" ? <Gift /> : <DollarSign />} {amount}
        </Badge>
      </ItemActions>
    </Item>
  );
};
