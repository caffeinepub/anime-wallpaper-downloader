import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

actor {
  include MixinStorage();

  type Wallpaper = {
    title : Text;
    resolution : Text;
    blob : Storage.ExternalBlob;
  };

  let wallpapers = Map.empty<Text, Wallpaper>();

  public shared ({ caller }) func addWallpaper(title : Text, resolution : Text, blob : Storage.ExternalBlob) : async () {
    let wallpaper : Wallpaper = {
      title;
      resolution;
      blob;
    };
    wallpapers.add(title, wallpaper);
  };

  public query ({ caller }) func getWallpaper(title : Text) : async ?Wallpaper {
    wallpapers.get(title);
  };

  public query ({ caller }) func listWallpapers() : async [Text] {
    wallpapers.entries().map(func(entry) { entry.0 }).toArray();
  };

  public query ({ caller }) func listWallpapersByResolution(resolution : Text) : async [Text] {
    wallpapers.entries().filter(func(entry) { entry.1.resolution == resolution }).map(func(entry) { entry.0 }).toArray();
  };
};
