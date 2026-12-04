import { useState } from "react";
import { useRules } from "@/api/rules/rules.query";
import { RuleList } from "./RuleList";
import { RuleForm } from "./RuleForm";
import { Button } from "@/components/ui/button";
import { Plus, Loader2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CorePrinciples() {
  const { data: rulesResponse, isLoading, isError, error, refetch } = useRules();
  const [showForm, setShowForm] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);

  const rules = rulesResponse?.data || [];

  // Log for debugging
  console.log('Rules Query State:', {
    isLoading,
    isError,
    error,
    rulesResponse,
    rules,
    rulesCount: rules.length
  });

  const handleAddPrinciple = () => {
    setEditingRuleId(null);
    setShowForm(true);
  };

  const handleEditPrinciple = (id: string) => {
    setEditingRuleId(id);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingRuleId(null);
    // Force a refetch to ensure we get the latest data
    refetch();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingRuleId(null);
  };

  return (
    <div className="px-4 lg:px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Core Principles</h1>
          <p className="mt-2 text-muted-foreground">
            Manage the principles displayed on the portfolio's About Us page
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Refresh"}
          </Button>
          {!showForm && (
            <Button className="gap-2" onClick={handleAddPrinciple}>
              <Plus className="h-4 w-4" />
              Add Principle
            </Button>
          )}
        </div>
      </div>

      {/* Form Card - Shows when adding or editing */}
      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {editingRuleId ? 'Edit Principle' : 'Create New Principle'}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFormCancel}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <RuleForm
              ruleId={editingRuleId || undefined}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">
            Failed to load principles. Please try again later.
          </p>
        </div>
      )}

      {/* Rules List */}
      {!isLoading && !isError && (
        <RuleList rules={rules} onEdit={handleEditPrinciple} />
      )}
    </div>
  );
}
