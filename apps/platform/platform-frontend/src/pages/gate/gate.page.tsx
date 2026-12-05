import { Badge } from "@marginal.credit/ui/badge.tsx";
import { Card } from "@marginal.credit/ui/card.tsx";
import { Button } from "@marginal.credit/ui/button.tsx";
import { HandCoins, Plus, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@marginal.credit/ui/dialog.tsx";
import { ItemGroup } from "@marginal.credit/ui/item.tsx";

import { Product } from "./product.tsx";

import { Header } from "../../parts/header.tsx";
import { useUser } from "../../modules/auth/useUser.ts";
import { Content } from "../../parts/content.tsx";
import bonnet from "../../assets/bonnet.svg";
import cap from "../../assets/cap.svg";
import hoodie from "../../assets/hoodie.svg";
import jean from "../../assets/jean.svg";
import jersey from "../../assets/jersey.svg";
import jort from "../../assets/jort.svg";
import longsleeve from "../../assets/longsleeve.svg";
import tshirt from "../../assets/tshirt.svg";

export const GatePage = () => {
  const user = useUser();

  return (
    <>
      <Header title={`Bienvenue, ${user.name}`} />
      <Content withHeader className="flex flex-col gap-4">
        <div className="flex justify-center items-center flex-col gap-4 pt-16 pb-24">
          <Badge variant="secondary">Mon solde</Badge>
          <Card className="p-4">
            <h2 className="text-7xl font-bold text-primary">
              {user.balance}
              <span className="text-lg text-accent-foreground font-medium">
                pts
              </span>
            </h2>
          </Card>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <Dialog>
            <DialogTrigger>
              <Button size="lg" className="w-fit">
                <Plus /> Gagner des points
              </Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className="max-h-full">
              <DialogHeader>
                <h2 className="font-bold text-lg">
                  Comment gagner des points ?
                </h2>
              </DialogHeader>
              <div className="overflow-scroll max-h-100">
                <ul className="list-disc space-y-1 pl-5">
                  <li>En parrainant des amis</li>
                  <li>En se rendant à des evennements Marginal</li>
                  <li>
                    En achetant des vêtements aux événements Marginal
                    <ItemGroup className="max-w-sm mt-3">
                      <Product
                        amount={200}
                        name="Maillot"
                        offer="reward"
                        image={jersey}
                      />
                      <Product
                        amount={250}
                        name="Jort"
                        offer="reward"
                        image={jort}
                      />
                      <Product
                        amount={100}
                        name="Bonnet"
                        offer="reward"
                        image={bonnet}
                      />
                      <Product
                        amount={400}
                        name="Jean levi's"
                        offer="reward"
                        image={jean}
                      />
                      <Product
                        amount={125}
                        name="T-shirt"
                        offer="reward"
                        image={tshirt}
                      />
                      <Product
                        amount={325}
                        name="Sweat-shirt"
                        offer="reward"
                        image={hoodie}
                      />
                      <Product
                        amount={125}
                        name="Casquette"
                        offer="reward"
                        image={cap}
                      />
                      <Product
                        amount={400}
                        name="Longsleeve"
                        offer="reward"
                        image={longsleeve}
                      />
                    </ItemGroup>
                  </li>
                </ul>
              </div>
              <DialogFooter>
                <DialogClose>
                  <Button size="lg" variant="outline" className="w-full">
                    <X /> Fermer
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger>
              <Button variant="outline" size="lg" className="w-fit">
                <HandCoins /> Dépenser mes points
              </Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className="max-h-full">
              <DialogHeader>
                <h2 className="font-bold text-lg">
                  Comment dépenser mes points ?
                </h2>
              </DialogHeader>
              <div className="overflow-scroll max-h-100">
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    En achetant des vêtements aux évennements Marginal{" "}
                    <ItemGroup className="max-w-sm mt-3">
                      <Product
                        amount={750}
                        name="Maillot"
                        offer="sale"
                        image={jersey}
                      />
                      <Product
                        amount={1000}
                        name="Jort"
                        offer="sale"
                        image={jort}
                      />
                      <Product
                        amount={400}
                        name="Bonnet"
                        offer="sale"
                        image={bonnet}
                      />
                      <Product
                        amount={1500}
                        name="Jean levi's"
                        offer="sale"
                        image={jean}
                      />
                      <Product
                        amount={500}
                        name="T-shirt"
                        offer="sale"
                        image={tshirt}
                      />
                      <Product
                        amount={1200}
                        name="Sweat-shirt"
                        offer="sale"
                        image={hoodie}
                      />
                      <Product
                        amount={400}
                        name="Casquette"
                        offer="sale"
                        image={cap}
                      />
                      <Product
                        amount={800}
                        name="Longsleeve"
                        offer="sale"
                        image={longsleeve}
                      />
                    </ItemGroup>
                  </li>
                </ul>
              </div>

              <DialogFooter>
                <DialogClose>
                  <Button size="lg" variant="outline" className="w-full">
                    <X /> Fermer
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/*<div className="mb-11">*/}
          {/*  <h2 className="text-xl font-semibold mb-2">*/}
          {/*    Comment gagner des points ?*/}
          {/*  </h2>*/}
          {/*  <hr />*/}
          {/*  <ul className="mt-2 list-disc space-y-1 pl-5">*/}
          {/*    <li>En parrainant des amis</li>*/}
          {/*    <li>En se rendant à des evennements Marginal</li>*/}
          {/*    <li>En achetant des vêtements aux événements Marginal</li>*/}
          {/*  </ul>*/}
          {/*</div>*/}

          {/*<h2 className="text-xl font-semibold mb-2">*/}
          {/*  Comment dépenser ses points ?*/}
          {/*</h2>*/}
          {/*<hr />*/}
          {/*<ul className="mt-2 list-disc space-y-1 pl-5">*/}
          {/*  <li>En achetant des vêtements aux évennements Marginal</li>*/}
          {/*</ul>*/}
        </div>
      </Content>
    </>
  );
};
