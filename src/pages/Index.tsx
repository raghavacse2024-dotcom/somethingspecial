import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import ProposalPage from "@/components/ProposalPage";
import RejectionPage from "@/components/RejectionPage";
import SurpriseGrid from "@/components/SurpriseGrid";
import PhotoComplimentsPage from "@/components/PhotoComplimentsPage";
import BouquetPage from "@/components/BouquetPage";
import MemoriesPage from "@/components/MemoriesPage";
import LoveLetterPage from "@/components/LoveLetterPage";
import FinalSurprise from "@/components/FinalSurprise";
import AudioPlayer from "@/components/AudioPlayer";

type Page = "proposal" | "rejection" | "grid" | "bouquet" | "photos" | "letter" | "flowers" | "final";

const Index = () => {
  const [page, setPage] = useState<Page>("proposal");

  const handleSelect = (id: string) => {
    if (id === "photos") setPage("photos");
    else if (id === "letter") setPage("letter");
    else if (id === "bouquet") setPage("bouquet");
    else if (id === "flowers") setPage("flowers");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-body">
      <FloatingHearts />
      <AudioPlayer />
      <AnimatePresence mode="wait">
        {page === "proposal" && (
          <ProposalPage
            key="proposal"
            onYes={() => setPage("grid")}
            onNo={() => setPage("rejection")}
          />
        )}
        {page === "rejection" && (
          <RejectionPage key="rejection" onTryAgain={() => setPage("proposal")} />
        )}
        {page === "grid" && (
          <SurpriseGrid key="grid" onSelect={handleSelect} />
        )}
        {page === "bouquet" && (
          <PhotoComplimentsPage key="bouquet" onReturn={() => setPage("grid")} />
        )}
        {page === "flowers" && (
          <BouquetPage key="flowers" onReturn={() => setPage("grid")} />
        )}
        {page === "photos" && (
          <MemoriesPage key="photos" onReturn={() => setPage("grid")} />
        )}
        {page === "letter" && (
          <LoveLetterPage key="letter" onReturn={() => setPage("grid")} />
        )}
        {page === "final" && <FinalSurprise key="final" />}
      </AnimatePresence>
      
      {page === "grid" && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20">
          <button
            onClick={() => setPage("final")}
            className="bg-accent text-accent-foreground font-body font-bold px-6 py-2 rounded-full text-sm tracking-wide uppercase shadow-lg animate-pulse"
          >
            One last surprise ✨
          </button>
        </div>
      )}
    </div>
  );
};

export default Index;
