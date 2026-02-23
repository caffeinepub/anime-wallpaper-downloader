import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Wallpaper } from '../backend';

export function useListWallpapers() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['wallpapers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWallpapers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWallpaper(title: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Wallpaper | null>({
    queryKey: ['wallpaper', title],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWallpaper(title);
    },
    enabled: !!actor && !isFetching && !!title,
  });
}

export function useGetAllWallpapers() {
  const { actor, isFetching } = useActor();

  return useQuery<Wallpaper[]>({
    queryKey: ['allWallpapers'],
    queryFn: async () => {
      if (!actor) return [];
      const titles = await actor.listWallpapers();
      const wallpapers = await Promise.all(
        titles.map(async (title) => {
          const wallpaper = await actor.getWallpaper(title);
          return wallpaper;
        })
      );
      return wallpapers.filter((w): w is Wallpaper => w !== null);
    },
    enabled: !!actor && !isFetching,
  });
}
