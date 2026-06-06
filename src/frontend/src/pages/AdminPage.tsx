import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddMenuItem,
  useDailyMenu,
  useDeleteMenuItem,
  useUpdateMenuItem,
  useVerifyPassword,
} from "@/hooks/useMenuApi";
import { toDailyMenuItemView } from "@/types";
import type { DailyMenuItemView } from "@/types";
import { CheckCircle, Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function isOk(
  result: { ok: string } | { err: string },
): result is { ok: string } {
  return "ok" in result;
}

/* ── Login Step ─────────────────────────────────────────────────────── */
function LoginStep({ onVerified }: { onVerified: (pw: string) => void }) {
  const [pw, setPw] = useState("");
  const verify = useVerifyPassword();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verify.mutate(pw, {
      onSuccess: (ok) => {
        if (ok) onVerified(pw);
        else toast.error("Incorrect password. Please try again.");
      },
      onError: () => toast.error("Could not verify password."),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 max-w-sm mx-auto"
      data-ocid="admin.login_form"
    >
      <div
        className="mx-auto w-14 h-14 rounded-full flex items-center justify-center shadow-warm"
        style={{ background: "oklch(var(--primary) / 0.15)" }}
      >
        <Lock className="w-6 h-6 text-primary" />
      </div>
      <p className="text-center font-body text-sm text-muted-foreground">
        Enter admin password to manage today's menu.
      </p>
      <div>
        <Label htmlFor="admin-pw" className="font-body text-sm">
          Password
        </Label>
        <Input
          id="admin-pw"
          type="password"
          placeholder="••••••••"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="mt-1 font-body"
          data-ocid="admin.password_input"
        />
      </div>
      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body"
        disabled={verify.isPending || !pw}
        data-ocid="admin.login_button"
      >
        {verify.isPending ? "Verifying…" : "Login"}
      </Button>
    </form>
  );
}

/* ── Edit Row ────────────────────────────────────────────────────────── */
interface EditRowProps {
  item: DailyMenuItemView;
  password: string;
  onDone: () => void;
}

function EditRow({ item, password, onDone }: EditRowProps) {
  const [name, setName] = useState(item.name);
  const [desc, setDesc] = useState(item.description ?? "");
  const update = useUpdateMenuItem();

  const handleSave = () => {
    update.mutate(
      { id: item.id, name, description: desc, password },
      {
        onSuccess: (res) => {
          if (isOk(res)) {
            toast.success("Item updated!");
            onDone();
          } else toast.error(res.err);
        },
        onError: () => toast.error("Failed to update item."),
      },
    );
  };

  return (
    <div className="flex items-center gap-2 py-2">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Item name"
        className="h-8 text-sm font-body flex-1 min-w-0"
        data-ocid="admin.edit_name_input"
      />
      <Input
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Description (optional)"
        className="h-8 text-sm font-body flex-1 min-w-0"
        data-ocid="admin.edit_desc_input"
      />
      <Button
        type="button"
        size="sm"
        className="h-8 px-3 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-body"
        onClick={handleSave}
        disabled={update.isPending || !name.trim()}
        data-ocid="admin.save_button"
      >
        Save
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-8 px-2 text-xs font-body"
        onClick={onDone}
        data-ocid="admin.cancel_button"
      >
        Cancel
      </Button>
    </div>
  );
}

/* ── Admin Panel ─────────────────────────────────────────────────────── */
interface AdminPanelProps {
  password: string;
}

function AdminPanel({ password }: AdminPanelProps) {
  const { data: rawItems, isLoading } = useDailyMenu();
  const items = rawItems?.map(toDailyMenuItemView) ?? [];
  const addItem = useAddMenuItem();
  const deleteItem = useDeleteMenuItem();
  const [editId, setEditId] = useState<bigint | null>(null);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addItem.mutate(
      { name: newName.trim(), description: newDesc.trim(), password },
      {
        onSuccess: (res) => {
          if (isOk(res)) {
            toast.success("Item added!");
            setNewName("");
            setNewDesc("");
          } else toast.error(res.err);
        },
        onError: () => toast.error("Failed to add item."),
      },
    );
  };

  const handleDelete = (id: bigint) => {
    deleteItem.mutate(
      { id, password },
      {
        onSuccess: (res) => {
          if (isOk(res)) {
            toast.success("Item deleted.");
            setDeleteConfirmId(null);
          } else toast.error(res.err);
        },
        onError: () => toast.error("Failed to delete item."),
      },
    );
  };

  return (
    <div className="space-y-6" data-ocid="admin.panel">
      {/* Success indicator */}
      <div className="flex items-center gap-2 text-xs font-body text-muted-foreground border border-green-600/30 rounded-lg px-3 py-2 bg-green-500/5">
        <CheckCircle className="w-3.5 h-3.5 text-green-600" />
        Logged in as admin
      </div>

      {/* Add new item */}
      <form onSubmit={handleAdd} className="space-y-2">
        <p className="font-body text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Add New Item
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Item name *"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="h-9 text-sm font-body"
            data-ocid="admin.new_name_input"
          />
          <Input
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="h-9 text-sm font-body"
            data-ocid="admin.new_desc_input"
          />
          <Button
            type="submit"
            size="sm"
            className="h-9 px-4 bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0"
            disabled={addItem.isPending || !newName.trim()}
            data-ocid="admin.add_button"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </form>

      {/* Item list */}
      <div>
        <p className="font-body text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Today's Items
        </p>
        {isLoading ? (
          <div className="space-y-2" data-ocid="admin.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-11 rounded-lg" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <p
            className="text-xs text-muted-foreground font-body py-6 text-center border border-dashed border-border rounded-lg"
            data-ocid="admin.empty_state"
          >
            No items yet — add your first item above!
          </p>
        ) : (
          <div className="space-y-1">
            {items.map((item, idx) => (
              <div key={String(item.id)} data-ocid={`admin.item.${idx + 1}`}>
                {editId === item.id ? (
                  <EditRow
                    item={item}
                    password={password}
                    onDone={() => setEditId(null)}
                  />
                ) : deleteConfirmId === item.id ? (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-destructive/30 bg-destructive/5 text-xs font-body">
                    <span className="flex-1 text-foreground/80">
                      Delete "{item.name}"?
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      className="h-7 px-3 text-xs"
                      onClick={() => handleDelete(item.id)}
                      disabled={deleteItem.isPending}
                      data-ocid={`admin.confirm_button.${idx + 1}`}
                    >
                      Delete
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-3 text-xs"
                      onClick={() => setDeleteConfirmId(null)}
                      data-ocid={`admin.cancel_button.${idx + 1}`}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-muted/50 transition-smooth border border-transparent hover:border-border">
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm text-foreground truncate">
                        {item.name}
                      </p>
                      {item.description && (
                        <p className="font-body text-xs text-muted-foreground truncate">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 flex-shrink-0"
                      onClick={() => setEditId(item.id)}
                      aria-label={`Edit ${item.name}`}
                      data-ocid={`admin.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 flex-shrink-0 text-destructive hover:text-destructive"
                      onClick={() => setDeleteConfirmId(item.id)}
                      aria-label={`Delete ${item.name}`}
                      data-ocid={`admin.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── AdminPage ───────────────────────────────────────────────────────── */
export function AdminPage() {
  const [password, setPassword] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 min-h-[60vh]" data-ocid="admin.page">
      <div className="container mx-auto px-5 max-w-2xl">
        <div
          className="rounded-2xl border border-border p-8 shadow-warm"
          style={{ background: "oklch(var(--card))" }}
        >
          <h1 className="font-display text-2xl font-bold text-foreground mb-6">
            {password ? "Admin Panel" : "Admin Login"}
          </h1>

          {password ? (
            <AdminPanel password={password} />
          ) : (
            <LoginStep onVerified={setPassword} />
          )}
        </div>
      </div>
    </section>
  );
}
