import { Button } from "@/components/ui/button";
import { Flag, RotateCcw, ChevronLeft, ChevronDown } from "lucide-react";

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
    <aside className="w-80 bg-sidebar-bg border-l border-border flex flex-col h-screen">
      {/* Play button */}
      <div className="p-6 border-b border-border/30">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-7 text-lg rounded-lg shadow-lg">
          Play
        </Button>
      </div>

      {/* Chat Box */}
      <div className="px-6 py-4 border-b border-border/30">
        <h3 className="text-muted-foreground text-xs font-medium mb-3 uppercase tracking-wide">Chat Box</h3>
        <div className="bg-card/20 border border-border/30 rounded-lg h-24">
          {/* Empty chat area */}
        </div>
      </div>

      {/* Moves list */}
      <div className="flex-1 overflow-hidden flex flex-col px-6 py-4">
        <h3 className="text-muted-foreground text-xs font-medium mb-3 uppercase tracking-wide">Moves</h3>
        <div className="bg-card/20 border border-border/30 rounded-lg p-4 flex-1 overflow-y-auto">
          <div className="space-y-1">
            {moves.map((move) => (
              <div key={move.number} className="flex gap-6 text-sm font-mono">
                <span className="text-muted-foreground w-6">{move.number}.</span>
                <span className="text-foreground w-16">{move.white}</span>
                <span className="text-foreground">{move.black}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="p-6 border-t border-border/30">
        <div className="flex gap-3 mb-3">
          <Button variant="secondary" size="icon" className="flex-1 bg-muted hover:bg-muted/80 h-11">
            <Flag className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="flex-1 bg-muted hover:bg-muted/80 h-11">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <ChevronLeft className="w-3 h-3" />
            <span>1</span>
          </div>
          <Button variant="link" className="text-xs text-muted-foreground p-0 h-auto flex items-center gap-1">
            <Flag className="w-3 h-3" />
            <span>Resign</span>
          </Button>
        </div>
      </div>
    </aside>
  );
};
