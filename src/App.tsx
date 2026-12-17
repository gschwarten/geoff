
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import WonderSchool from "./pages/WonderSchool";
import Gilead from "./pages/Gilead";
import Lovable from "./pages/Lovable";
import BookRun from "./pages/BookRun";
import Zipline from "./pages/Zipline";
import YC from "./pages/YC";
import Stand from "./pages/Stand";
import Sequencing from "./pages/Sequencing";
import HipaaHelper from "./pages/HipaaHelper";
import WeeklyReadout from "./pages/WeeklyReadout";
import AkidoCaseStudy from "./pages/AkidoCaseStudy";
import AkidoFunnel from "./pages/AkidoFunnel";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/wonderschool" element={<WonderSchool />} />
          <Route path="/gilead" element={<Gilead />} />
          <Route path="/lovable" element={<Lovable />} />
          <Route path="/bookrun" element={<BookRun />} />
          <Route path="/zipline" element={<Zipline />} />
          <Route path="/yc" element={<YC />} />
          <Route path="/stand" element={<Stand />} />
          <Route path="/sequencing" element={<Sequencing />} />
          <Route path="/hipaa-helper" element={<HipaaHelper />} />
          <Route path="/weekly-readout" element={<WeeklyReadout />} />
          <Route path="/work/akido" element={<AkidoCaseStudy />} />
          <Route path="/work/akido-funnel" element={<AkidoFunnel />} />
          <Route path="/ai-work" element={<Navigate to="/work/akido" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
