import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import About from "./pages/About";
import Discipline from "./pages/Discipline";
import Explore from "./pages/Explore";
import Albums from "./pages/Albums";
import WritingRoom from "./pages/WritingRoom";
import Submit from "./pages/Submit";
import SubmitForm from "./pages/SubmitForm";
import Contact from "./pages/Contact";
import TeamLogin from "./pages/TeamLogin";
import TeamDashboard from "./pages/TeamDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/discipline" element={<Discipline />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/writing" element={<WritingRoom />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/submit/:stream" element={<SubmitForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team-login" element={<TeamLogin />} />
          <Route path="/admin" element={<TeamDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
