import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Loader2, Monitor } from 'lucide-react';
import { useWallpaperDownload } from '../hooks/useWallpaperDownload';
import type { Wallpaper } from '../backend';
import { Badge } from '@/components/ui/badge';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
}

export function WallpaperCard({ wallpaper }: WallpaperCardProps) {
  const { downloadWallpaper, isDownloading } = useWallpaperDownload();
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageUrl = wallpaper.blob.getDirectURL();

  const handleDownload = async () => {
    await downloadWallpaper(wallpaper.blob, wallpaper.title, wallpaper.resolution);
  };

  return (
    <Card className="group overflow-hidden border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm">
      <CardContent className="p-0 relative aspect-video overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-muted-foreground animate-spin" />
          </div>
        )}
        <img
          src={imageUrl}
          alt={wallpaper.title}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Resolution Badge Overlay */}
        <div className="absolute top-3 right-3">
          <Badge 
            variant="secondary" 
            className="bg-background/90 backdrop-blur-sm border border-border/50 shadow-lg font-mono text-xs"
          >
            <Monitor className="w-3 h-3 mr-1" />
            {wallpaper.resolution}
          </Badge>
        </div>

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </CardContent>

      <CardFooter className="flex flex-col items-start gap-3 p-4">
        <div className="w-full">
          <h3 className="font-bold text-lg line-clamp-1 mb-1 group-hover:text-primary transition-colors">
            {wallpaper.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            High quality anime wallpaper
          </p>
        </div>

        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          size="lg"
        >
          {isDownloading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Downloading...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              Download
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
