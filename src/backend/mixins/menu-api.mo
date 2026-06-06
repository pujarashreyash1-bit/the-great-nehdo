import Map "mo:core/Map";
import Types "../types/menu";
import Common "../types/common";
import MenuLib "../lib/menu";

mixin (
  items : Map.Map<Types.MenuItemId, Types.DailyMenuItem>,
  nextId : { var value : Nat },
  adminPassword : { var value : Text }
) {

  /// Returns all current daily menu items
  public query func getDailyMenu() : async [Types.DailyMenuItem] {
    MenuLib.getAll(items)
  };

  /// Verifies admin password; returns true if correct
  public query func verifyPassword(password : Text) : async Bool {
    MenuLib.checkPassword(password, adminPassword.value)
  };

  /// Adds a new menu item (requires valid admin password)
  public func addMenuItem(
    password : Text,
    name : Text,
    description : ?Text
  ) : async Common.Result<Types.DailyMenuItem> {
    if (not MenuLib.checkPassword(password, adminPassword.value)) {
      return #err("Invalid password");
    };
    #ok(MenuLib.add(items, nextId, name, description))
  };

  /// Updates an existing menu item (requires valid admin password)
  public func updateMenuItem(
    password : Text,
    id : Types.MenuItemId,
    name : Text,
    description : ?Text
  ) : async Common.Result<Types.DailyMenuItem> {
    if (not MenuLib.checkPassword(password, adminPassword.value)) {
      return #err("Invalid password");
    };
    MenuLib.update(items, id, name, description)
  };

  /// Deletes a menu item (requires valid admin password)
  public func deleteMenuItem(
    password : Text,
    id : Types.MenuItemId
  ) : async Common.Result<()> {
    if (not MenuLib.checkPassword(password, adminPassword.value)) {
      return #err("Invalid password");
    };
    MenuLib.delete(items, id)
  };
};
