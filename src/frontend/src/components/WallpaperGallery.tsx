import { useGetAllWallpapers } from '../hooks/useQueries';
import { WallpaperCard } from './WallpaperCard';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function WallpaperGallery() {
  const { data: wallpapers, isLoading, error } = useGetAllWallpapers();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-[240px] w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Failed to load wallpapers. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  if (!wallpapers || wallpapers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <AlertCircle className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No wallpapers available</h3>
        <p className="text-muted-foreground">
          Check back later for new anime wallpapers!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Featured Wallpapers
        </h2>
        <p className="text-muted-foreground">
          {wallpapers.length} {wallpapers.length === 1 ? 'wallpaper' : 'wallpapers'} available
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wallpapers.map((wallpaper) => (
          <WallpaperCard
            key={wallpaper.title}
            wallpaper={wallpaper}
          />
        ))}
      </div>
    </div>
  );
}
