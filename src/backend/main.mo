import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Migration "migration";

(with migration = Migration.run)
actor {
  include MixinStorage();

  type Language = {
    #hindi;
    #gujarati;
    #english;
  };

  module Language {
    public func compare(a : Language, b : Language) : Order.Order {
      switch (a, b) {
        case (#hindi, #hindi) { #equal };
        case (#hindi, _) { #less };
        case (#gujarati, #hindi) { #greater };
        case (#gujarati, #gujarati) { #equal };
        case (#gujarati, #english) { #less };
        case (#english, #english) { #equal };
        case (#english, _) { #greater };
      };
    };
  };

  type DeityProfile = {
    name : Text;
    photo : Storage.ExternalBlob;
    language : Language;
  };

  module DeityProfile {
    public func compare(a : DeityProfile, b : DeityProfile) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let profiles = Map.empty<Principal, Map.Map<Text, DeityProfile>>();
  let prayerCounts = Map.empty<Principal, Map.Map<Text, Map.Map<Int, Nat>>>();

  public shared ({ caller }) func createProfile(
    name : Text,
    photo : Storage.ExternalBlob,
    language : Language,
  ) : async () {
    let userProfiles = switch (profiles.get(caller)) {
      case (null) {
        let newProfiles = Map.empty<Text, DeityProfile>();
        profiles.add(caller, newProfiles);
        newProfiles;
      };
      case (?existing) { existing };
    };

    let profile : DeityProfile = { name; photo; language };
    userProfiles.add(name, profile);

    switch (prayerCounts.get(caller)) {
      case (null) {
        let newCounts = Map.empty<Text, Map.Map<Int, Nat>>();
        newCounts.add(name, Map.empty<Int, Nat>());
        prayerCounts.add(caller, newCounts);
      };
      case (?existing) {
        if (not existing.containsKey(name)) {
          existing.add(name, Map.empty<Int, Nat>());
        };
      };
    };
  };

  public shared ({ caller }) func switchProfile(deityName : Text) : async () {
    let userProfiles = switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User has no profiles") };
      case (?existing) { existing };
    };
    if (not userProfiles.containsKey(deityName)) {
      Runtime.trap("Deity profile not found");
    };
  };

  public shared ({ caller }) func incrementPrayerCount(deityName : Text) : async Nat {
    let dailyCounts = switch (prayerCounts.get(caller)) {
      case (null) { Runtime.trap("No prayer counts for user") };
      case (?existing) {
        switch (existing.get(deityName)) {
          case (null) { Runtime.trap("No prayers for this deity yet") };
          case (?counts) { counts };
        };
      };
    };

    let today = Time.now();
    let currentCount = switch (dailyCounts.get(today)) {
      case (null) { 0 };
      case (?count) { count };
    };

    let newCount = currentCount + 1;
    dailyCounts.add(today, newCount);

    newCount;
  };

  public query ({ caller }) func getDailyReport(deityName : Text) : async [(Int, Nat)] {
    let dailyCounts = switch (prayerCounts.get(caller)) {
      case (null) { Runtime.trap("No prayer counts for user") };
      case (?existing) {
        switch (existing.get(deityName)) {
          case (null) { Runtime.trap("No prayers for this deity yet") };
          case (?counts) { counts };
        };
      };
    };

    dailyCounts.toArray();
  };

  public query ({ caller }) func getWeeklyReport(deityName : Text) : async Nat {
    let dailyCounts = switch (prayerCounts.get(caller)) {
      case (null) { Runtime.trap("No prayer counts for user") };
      case (?existing) {
        switch (existing.get(deityName)) {
          case (null) { Runtime.trap("No prayers for this deity yet") };
          case (?counts) { counts };
        };
      };
    };

    var weeklyTotal = 0;
    for (count in dailyCounts.values()) {
      weeklyTotal += count;
    };

    weeklyTotal;
  };

  public query ({ caller }) func getProfiles() : async [Text] {
    switch (profiles.get(caller)) {
      case (null) { [] };
      case (?existing) { existing.keys().toArray() };
    };
  };

  public query ({ caller }) func getProfileDetails(deityName : Text) : async DeityProfile {
    let userProfiles = switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User has no profiles") };
      case (?existing) { existing };
    };

    switch (userProfiles.get(deityName)) {
      case (null) { Runtime.trap("Deity profile not found") };
      case (?profile) { profile };
    };
  };
};
