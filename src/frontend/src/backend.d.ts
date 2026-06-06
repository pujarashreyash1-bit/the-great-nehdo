import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type MenuItemId = bigint;
export type Result = {
    __kind__: "ok";
    ok: DailyMenuItem;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface DailyMenuItem {
    id: MenuItemId;
    name: string;
    description?: string;
}
export interface backendInterface {
    addMenuItem(password: string, name: string, description: string | null): Promise<Result>;
    deleteMenuItem(password: string, id: MenuItemId): Promise<Result_1>;
    getDailyMenu(): Promise<Array<DailyMenuItem>>;
    updateMenuItem(password: string, id: MenuItemId, name: string, description: string | null): Promise<Result>;
    verifyPassword(password: string): Promise<boolean>;
}
