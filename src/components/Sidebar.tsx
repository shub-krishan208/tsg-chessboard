import { Button } from "@/components/ui/button";
import { 
  Gamepad2, 
  Puzzle, 
  GraduationCap, 
  Eye, 
  Users, 
  Wrench, 
  User,
  Globe,
  HelpCircle
} from "lucide-react";

const navItems = [
  { icon: Gamepad2, label: "Play", active: true },
  { icon: Puzzle, label: "Puzzles" },
  { icon: GraduationCap, label: "Learn" },
  { icon: Eye, label: "Watch" },
  { icon: Users, label: "Community" },
  { icon: Wrench, label: "Tools" },
  { icon: User, label: "Profile" },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-sidebar-bg border-r border-border flex flex-col h-screen p-4">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2">
        <h1 className="text-2xl font-bold text-foreground">Chess|TSG</h1>
        <span className="text-3xl">♟️</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              item.active
                ? 'bg-sidebar-hover text-primary'
                : 'text-muted-foreground hover:bg-sidebar-item hover:text-foreground'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Auth buttons */}
      <div className="space-y-2 mb-6">
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
          Sign Up
        </Button>
        <Button variant="secondary" className="w-full">
          Login
        </Button>
      </div>

      {/* Footer */}
      <div className="space-y-2 border-t border-border pt-4">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
          <Globe className="w-5 h-5" />
          <span className="text-sm">English</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
          <HelpCircle className="w-5 h-5" />
          <span className="text-sm">Support</span>
        </button>
      </div>
    </aside>
  );
};
