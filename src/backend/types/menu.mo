import Common "common";

module {
  public type MenuItemId = Common.MenuItemId;

  public type DailyMenuItem = {
    id : MenuItemId;
    name : Text;
    description : ?Text;
  };

  public type MenuResult = Common.Result<DailyMenuItem>;
  public type DeleteResult = Common.Result<()>;
  public type AuthResult = Common.Result<DailyMenuItem>;
};
