import { Card } from "@/components/ui/card";

const INITIAL_BOARD = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
  ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
  ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'],
];

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export const ChessBoard = () => {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Top player info */}
      <Card className="w-full max-w-[600px] bg-card/50 border-border p-3 flex items-center gap-3">
        <div className="w-10 h-10 bg-destructive rounded flex items-center justify-center text-xl">
          👑
        </div>
        <div className="flex flex-col">
          <span className="text-foreground font-semibold">The duke</span>
          <span className="text-muted-foreground text-sm">(420)</span>
        </div>
        <div className="flex gap-1 ml-auto">
          <div className="w-4 h-5 bg-muted rounded-sm"></div>
          <div className="w-4 h-5 bg-muted rounded-sm"></div>
        </div>
      </Card>

      {/* Chess board */}
      <div className="relative">
        {/* Rank numbers */}
        <div className="absolute -left-8 top-0 h-full flex flex-col justify-around text-primary font-bold">
          {RANKS.map((rank) => (
            <div key={rank} className="h-[60px] md:h-[70px] flex items-center justify-center">
              {rank}
            </div>
          ))}
        </div>

        {/* Board */}
        <div className="border-4 border-border/50 shadow-2xl">
          {INITIAL_BOARD.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {row.map((piece, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0;
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`w-[60px] h-[60px] md:w-[70px] md:h-[70px] flex items-center justify-center text-4xl md:text-5xl cursor-pointer transition-all hover:brightness-110 ${
                      isLight ? 'bg-chess-light' : 'bg-chess-dark'
                    }`}
                  >
                    {piece}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* File letters */}
        <div className="flex justify-around mt-1 text-primary font-bold">
          {FILES.map((file) => (
            <div key={file} className="w-[60px] md:w-[70px] text-center">
              {file}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom player info */}
      <Card className="w-full max-w-[600px] bg-card/50 border-border p-3 flex items-center gap-3">
        <div className="w-10 h-10 bg-destructive rounded flex items-center justify-center text-xl">
          👑
        </div>
        <div className="flex flex-col">
          <span className="text-foreground font-semibold">Noobmaster69</span>
          <span className="text-muted-foreground text-sm">(679)</span>
        </div>
        <div className="flex gap-1 ml-auto">
          <div className="w-4 h-5 bg-muted rounded-sm"></div>
          <div className="w-4 h-5 bg-muted rounded-sm"></div>
        </div>
      </Card>
    </div>
  );
};
