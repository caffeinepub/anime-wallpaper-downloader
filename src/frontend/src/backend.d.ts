import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Wallpaper {
    title: string;
    blob: ExternalBlob;
    resolution: string;
}
export interface backendInterface {
    addWallpaper(title: string, resolution: string, blob: ExternalBlob): Promise<void>;
    getWallpaper(title: string): Promise<Wallpaper | null>;
    listWallpapers(): Promise<Array<string>>;
    listWallpapersByResolution(resolution: string): Promise<Array<string>>;
}
