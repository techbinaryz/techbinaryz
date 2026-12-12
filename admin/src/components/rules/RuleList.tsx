import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Rule } from "@/api/rules/rules.query";
import { useDeleteRule } from "@/api/rules/rules.mutation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Edit, EllipsisVertical, Loader2, Trash } from "lucide-react";
import { toast } from "sonner";

interface RuleListProps {
  rules: Rule[];
  isLoading?: boolean;
  onEdit?: (id: string) => void;
}

function formatTimestamp(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function hasBeenEdited(rule: Rule): boolean {
  const created = rule.created_at ?? rule.createdAt;
  const updated = rule.updated_at ?? rule.updatedAt;
  if (!created || !updated) return false;
  return new Date(updated).getTime() - new Date(created).getTime() > 1000;
}

export function RuleList({ rules, isLoading, onEdit }: RuleListProps) {
  const navigate = useNavigate();
  const deleteMutation = useDeleteRule();
  const [deletingRule, setDeletingRule] = useState<Rule | null>(null);

  const handleEdit = (rule: Rule) => {
    if (onEdit) {
      onEdit(rule._id);
    } else {
      navigate({ to: "/rules/$id", params: { id: rule._id } });
    }
  };

  const handleDelete = async () => {
    if (!deletingRule) return;
    try {
      await deleteMutation.mutateAsync(deletingRule._id);
      toast.success("Principle deleted successfully");
      setDeletingRule(null);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete principle"
      );
    }
  };

  // ── Loading skeletons ────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
        {[1, 2, 3].map((n) => (
          <Card key={n} className="rounded-2xl overflow-hidden">
            <CardContent className="flex flex-col gap-3 p-5 pb-4">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
            <div className="flex items-center border-t px-5 py-3">
              <Skeleton className="h-3 w-28" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  // ── Empty state ──────────────────────────────────────────────────────────
  if (rules.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-muted-foreground">
            <p className="text-lg font-medium mb-2">No principles yet</p>
            <p className="text-sm">
              Click "Add Principle" to create your first core principle
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const sortedRules = [...rules].sort((a, b) => {
    const orderA = a.display_order ?? a.priority ?? 0;
    const orderB = b.display_order ?? b.priority ?? 0;
    return orderA - orderB;
  });

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
        {sortedRules.map((rule) => {
          const isActive = rule.is_active ?? rule.active;
          const created = rule.created_at ?? rule.createdAt;
          const updated = rule.updated_at ?? rule.updatedAt;
          const edited = hasBeenEdited(rule);

          return (
            <Card
              key={rule._id}
              className="flex flex-col gap-0 overflow-hidden rounded-2xl border shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Card body */}
              <CardContent className="flex-1 flex flex-col gap-3 p-5 pb-4">
                {/* Top row: title + menu — no extra top space */}
                <div className="flex items-start justify-between gap-2">
                  <p className="text-base font-semibold leading-snug line-clamp-2">
                    {rule.title}
                  </p>

                  <DropdownMenu>
                    <DropdownMenuTrigger className="shrink-0 mt-0.5">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <EllipsisVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-36" align="end">
                      <DropdownMenuItem onClick={() => handleEdit(rule)}>
                        <Edit /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => setDeletingRule(rule)}
                      >
                        <Trash /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Badges */}
                {(rule.category || isActive !== undefined) && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {rule.category && (
                      <Badge variant="secondary" className="text-xs capitalize">
                        {rule.category.replace(/_/g, " ")}
                      </Badge>
                    )}
                    {isActive !== undefined && (
                      <Badge
                        variant={isActive ? "default" : "outline"}
                        className="text-xs"
                      >
                        {isActive ? "Active" : "Inactive"}
                      </Badge>
                    )}
                  </div>
                )}

                {/* Description — 2-line clamp */}
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {rule.description}
                </p>
              </CardContent>

              {/* Footer strip — full-width divider, timestamp */}
              <div className="flex items-center border-t px-5 py-3">
                <p className="text-[10px] text-muted-foreground shrink-0">
                  {edited
                    ? `Edited ${formatTimestamp(updated)}`
                    : `Created ${formatTimestamp(created)}`}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deletingRule}
        onOpenChange={(open) => !open && setDeletingRule(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deletingRule?.title}". This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
