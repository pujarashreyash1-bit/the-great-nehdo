import Map "mo:core/Map";
import Types "types/menu";
import MenuLib "lib/menu";
import MenuMixin "mixins/menu-api";

actor {
  let menuItems = Map.empty<Types.MenuItemId, Types.DailyMenuItem>();
  let nextId = { var value : Nat = 0 };
  let adminPassword = { var value : Text = "Ajay@Nehdo" };

  // Always enforce the current admin password on every deploy
  do {
    adminPassword.value := "Ajay@Nehdo";
  };

  // Seed default daily menu items on first deployment
  do {
    if (menuItems.isEmpty()) {
      MenuLib.seedDefaults(menuItems, nextId);
    };
  };

  include MenuMixin(menuItems, nextId, adminPassword);
};
