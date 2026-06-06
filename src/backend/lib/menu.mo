import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Types "../types/menu";
import Common "../types/common";

module {
  public type DailyMenuItem = Types.DailyMenuItem;
  public type MenuItemId = Types.MenuItemId;

  /// Returns all daily menu items as an immutable array
  public func getAll(
    items : Map.Map<MenuItemId, DailyMenuItem>
  ) : [DailyMenuItem] {
    items.values().toArray()
  };

  /// Adds a new menu item; returns the created item
  public func add(
    items : Map.Map<MenuItemId, DailyMenuItem>,
    nextId : { var value : Nat },
    name : Text,
    description : ?Text
  ) : DailyMenuItem {
    let id = nextId.value;
    nextId.value += 1;
    let item : DailyMenuItem = { id; name; description };
    items.add(id, item);
    item
  };

  /// Updates an existing menu item by id; returns updated item or error
  public func update(
    items : Map.Map<MenuItemId, DailyMenuItem>,
    id : MenuItemId,
    name : Text,
    description : ?Text
  ) : Common.Result<DailyMenuItem> {
    switch (items.get(id)) {
      case null { #err("Menu item not found") };
      case (?_) {
        let updated : DailyMenuItem = { id; name; description };
        items.add(id, updated);
        #ok(updated)
      };
    }
  };

  /// Deletes a menu item by id; returns ok or error
  public func delete(
    items : Map.Map<MenuItemId, DailyMenuItem>,
    id : MenuItemId
  ) : Common.Result<()> {
    switch (items.get(id)) {
      case null { #err("Menu item not found") };
      case (?_) {
        items.remove(id);
        #ok(())
      };
    }
  };

  /// Validates the admin password
  public func checkPassword(provided : Text, stored : Text) : Bool {
    provided == stored
  };

  /// Seeds the default Kathiyawadi menu items into an empty map
  public func seedDefaults(
    items : Map.Map<MenuItemId, DailyMenuItem>,
    nextId : { var value : Nat }
  ) {
    let defaults : [(Text, ?Text)] = [
      ("Bajra rotla", ?"Freshly made bajra (pearl millet) flatbread on traditional chulha"),
      ("Sev tameta", ?"Spicy tomato curry with crunchy sev — a Kathiyawadi classic"),
      ("Ringan no olo", ?"Smoky roasted brinjal (eggplant) bharta with spices"),
      ("Kadhi", ?"Tangy yogurt-based kadhi with village-style tempering"),
      ("Chaas", ?"Refreshing spiced buttermilk — the soul of a Kathiyawadi meal"),
      ("Gud & ghee", ?"Pure jaggery and clarified butter to finish the meal")
    ];
    for ((name, desc) in defaults.vals()) {
      ignore add(items, nextId, name, desc);
    };
  };
};
