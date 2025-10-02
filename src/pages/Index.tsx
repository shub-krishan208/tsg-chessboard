import { ChessBoard } from "@/components/ChessBoard";
import { Sidebar } from "@/components/Sidebar";
import { RightPanel } from "@/components/RightPanel";
import backgroundImage from "@/assets/chess-background.png";

const Index = () => {
  return (
    <div className="flex min-h-screen w-full bg-background relative overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      
      {/* Content */}
      <div className="relative z-10 flex w-full">
        {/* Left Sidebar - hidden on mobile */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main chess board area */}
        <main className="flex-1 flex items-center justify-center p-4 md:p-8">
          <ChessBoard />
        </main>

        {/* Right Panel - hidden on mobile and tablet */}
        <div className="hidden xl:block">
          <RightPanel />
        </div>
      </div>

      {/* Mobile navigation hint */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-20 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 text-center text-sm text-muted-foreground">
        View on desktop for full navigation and moves panel
      </div>
    </div>
  );
};

export default Index;
