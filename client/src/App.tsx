import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Research from './pages/Research';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import { Route, Switch } from 'wouter';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'rgb(245 245 245)', color: 'rgb(0 0 0)' }}>
            <Navigation />
            <main style={{ flex: 1 }}>
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/research" component={Research} />
                <Route path="/research/" component={Research} />
                <Route path="/blog/:id" component={BlogPost} />
                <Route path="/blog" component={Blog} />
                <Route path="/blog/" component={Blog} />
                <Route component={NotFound} />
              </Switch>
            </main>
            <Footer />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
