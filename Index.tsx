import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ContentRow } from '@/components/ContentRow';
import { ContentModal } from '@/components/ContentModal';
import { useContent } from '@/hooks/useContent';
import { ContentItem } from '@/types/content';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const { movies, series, live, isLoading } = useContent();
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleItemClick = (item: ContentItem) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handlePlay = () => {
    if (selectedItem) {
      window.open(selectedItem.url, '_blank');
    }
  };

  // Get featured item (first live or first movie)
  const featuredItem = live[0] || movies[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-16 md:pt-16">
        <HeroSection 
          item={featuredItem} 
          onPlay={() => featuredItem && handleItemClick(featuredItem)} 
        />

        <div className="relative z-10 -mt-20 space-y-2">
          <ContentRow
            title="🔴 Ao Vivo Agora"
            items={live}
            onItemClick={handleItemClick}
          />
          
          <ContentRow
            title="🎬 Filmes em Destaque"
            items={movies}
            onItemClick={handleItemClick}
          />
          
          <ContentRow
            title="📺 Séries Populares"
            items={series}
            onItemClick={handleItemClick}
          />
        </div>
      </main>

      <ContentModal
        item={selectedItem}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 GOFLIX. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
