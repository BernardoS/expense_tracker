import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { Calendar, TrendingUp, Wallet, BarChart3, Plus, Target } from "lucide-react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ExpenseProvider } from "./contexts/ExpenseContext";
import DayPage from "./pages/DayPage";
import MonthPage from "./pages/MonthPage";
import ExpensePage from "./pages/ExpensePage";
import AnalysisPage from "./pages/AnalysisPage";

function Navigation() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: "/", label: "Dia", icon: Calendar },
    { path: "/mes", label: "Mês", icon: TrendingUp },
    { path: "/analise", label: "Análise", icon: BarChart3 },
    { path: "/gastos", label: "Gastos", icon: Wallet },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <button onClick={() => setLocation('/')} className="flex items-center gap-2" aria-label="Ir para o dia">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-border bg-[#FDE047] shadow-[2px_2px_0_#1A1A1A]"><Target className="h-5 w-5" /></span>
          <span className="font-display text-lg leading-none">Finly</span>
        </button>
        <nav className="hidden items-center gap-2 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location === item.path;
            return <button key={item.path} onClick={() => setLocation(item.path)} className={`flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-transform ${active ? 'border-border bg-[#FDE047] text-foreground shadow-[2px_2px_0_#1A1A1A]' : 'border-transparent text-muted-foreground hover:border-border hover:bg-secondary'}`}><Icon className="h-[18px] w-[18px]" />{item.label}</button>;
          })}
        </nav>
        <button onClick={() => setLocation('/gastos')} className="hidden items-center gap-2 rounded-xl border-2 border-border bg-secondary px-4 py-2 text-xs font-bold shadow-[2px_2px_0_#1A1A1A] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 md:flex"><Plus className="h-4 w-4" /> Registrar gasto</button>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-border bg-card md:hidden">
      <div className="container flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 px-4 py-2 text-xs font-bold transition-all ${
                location === item.path
                  ? "border-border bg-[#FDE047] text-foreground shadow-[2px_2px_0_#1A1A1A]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={1.5} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={DayPage} />
      <Route path={"/mes"} component={MonthPage} />
      <Route path={"/analise"} component={AnalysisPage} />
      <Route path={"/gastos"} component={ExpensePage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ExpenseProvider>
          <TooltipProvider>
            <Toaster />
            <Navigation />
            <main className="min-h-screen pb-20 md:pb-8"><Router /></main>
          </TooltipProvider>
        </ExpenseProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
