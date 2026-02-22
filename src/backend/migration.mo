import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";

module {
  type DeityProfile = {
    name : Text;
    photo : Storage.ExternalBlob;
    language : { #hindi; #gujarati; #english };
  };

  type OldActor = {
    profiles : Map.Map<Principal, Map.Map<Text, DeityProfile>>;
    prayerCounts : Map.Map<Principal, Map.Map<Text, Map.Map<Int, Nat>>>;
  };

  type NewActor = {
    profiles : Map.Map<Principal, Map.Map<Text, {
      name : Text;
      photo : Storage.ExternalBlob;
      language : { #hindi; #gujarati; #english };
    }>>;
    prayerCounts : Map.Map<Principal, Map.Map<Text, Map.Map<Int, Nat>>>;
  };

  public func run(old : OldActor) : NewActor {
    {
      profiles = old.profiles;
      prayerCounts = old.prayerCounts;
    };
  };
};
