import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Rule } from "@/api/rules/rules.query";
import { useDeleteRule } from "@/api/rules/rules.mutation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Edit, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface RuleListProps {
  rules: Rule[];
  onEdit?: (id: string) => void;
}

export function RuleList({ rules, onEdit }: RuleListProps) {
  const navigate = useNavigate();
  const deleteMutation = useDeleteRule();
  const [deletingRule, setDeletingRule] = useState<Rule | null>(null);

  const handleEdit = (rule: Rule) => {
    if (onEdit) {
      onEdit(rule._id);
    } else {
      navigate({ to: '/rules/$id', params: { id: rule._id } });
    }
  };

  const handleDelete = async () => {
    if (!deletingRule) return;

    try {
      await deleteMutation.mutateAsync(deletingRule._id);
      toast.success("Principle deleted successfully");
      setDeletingRule(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete principle");
    }
  };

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

  // Sort by display_order or priority
  const sortedRules = [...rules].sort((a, b) => {
    const orderA = a.display_order ?? a.priority ?? 0;
    const orderB = b.display_order ?? b.priority ?? 0;
    return orderA - orderB;
  });

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedRules.map((rule) => (
          <Card key={rule._id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg line-clamp-2">{rule.title}</CardTitle>
                  <CardDescription className="mt-1 flex items-center gap-2 flex-wrap">
                    {rule.category && (
                      <Badge variant="secondary" className="text-xs capitalize">
                        {rule.category.replace("_", " ")}
                      </Badge>
                    )}
                    {(rule.is_active !== undefined || rule.active !== undefined) && (
                      <Badge
                        variant={(rule.is_active ?? rule.active) ? "default" : "outline"}
                        className="text-xs"
                      >
                        {(rule.is_active ?? rule.active) ? "Active" : "Inactive"}
                      </Badge>
                    )}
                    {(rule.display_order !== undefined || rule.priority !== undefined) && (
                      <span className="text-xs text-muted-foreground">
                        Order: {rule.display_order ?? rule.priority}
                      </span>
                    )}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                {rule.description}
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(rule)}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setDeletingRule(rule)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingRule} onOpenChange={(open) => !open && setDeletingRule(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deletingRule?.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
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
