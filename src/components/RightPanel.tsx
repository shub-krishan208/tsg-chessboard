import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Flag, RotateCcw, MessageSquare } from "lucide-react";

const moves = [
  { number: 1, white: "f3", black: "d6" },
  { number: 2, white: "e3", black: "c5" },
  { number: 3, white: "Qe2", black: "Qe4+" },
  { number: 4, white: "g3", black: "Qe7" },
  { number: 5, white: "Qb5+", black: "c6" },
  { number: 6, white: "Qxe5", black: "dxe5" },
];

export const RightPanel = () => {
  return (
    <aside className="w-80 bg-sidebar-bg border-l border-border flex flex-col h-screen p-4">
      {/* Play button */}
      <Button className="w-full mb-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg">
        Play
      </Button>

      {/* Chat Box */}
      <div className="mb-4">
        <h3 className="text-muted-foreground text-sm font-medium mb-2">Chat Box</h3>
        <Card className="bg-card/30 border-border p-4 h-32">
          {/* Empty chat box */}
        </Card>
      </div>

      {/* Moves list */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <h3 className="text-muted-foreground text-sm font-medium mb-2">Moves</h3>
        <Card className="bg-card/30 border-border p-4 flex-1 overflow-y-auto">
          <div className="space-y-2">
            {moves.map((move) => (
              <div key={move.number} className="flex gap-4 text-sm">
                <span className="text-muted-foreground w-6">{move.number}.</span>
                <span className="text-foreground w-16">{move.white}</span>
                <span className="text-foreground">{move.black}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom controls */}
      <div className="flex gap-2 mt-4">
        <Button variant="secondary" size="icon" className="flex-1">
          <Flag className="w-4 h-4" />
        </Button>
        <Button variant="secondary" size="icon" className="flex-1">
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button variant="destructive" className="flex-[2]">
          <MessageSquare className="w-4 h-4 mr-2" />
          Resign
        </Button>
      </div>
    </aside>
  );
};
