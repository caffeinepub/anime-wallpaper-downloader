import { useState } from 'react';
import type { ExternalBlob } from '../backend';

export function useWallpaperDownload() {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadWallpaper = async (
    blob: ExternalBlob,
    title: string,
    resolution: string
  ) => {
    try {
      setIsDownloading(true);
      
      // Get the bytes from the blob
      const bytes = await blob.getBytes();
      
      // Create a blob URL
      const blobObj = new Blob([bytes], { type: 'image/jpeg' });
      const url = URL.createObjectURL(blobObj);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '-')}_${resolution}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the blob URL
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return { downloadWallpaper, isDownloading };
}
