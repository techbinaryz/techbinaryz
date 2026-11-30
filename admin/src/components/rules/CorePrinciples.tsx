import { useRules } from "@/api/rules/rules.query";
import { RuleList } from "./RuleList";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export default function CorePrinciples() {
  const navigate = useNavigate();
  const { data: rulesResponse, isLoading, isError } = useRules();

  const rules = rulesResponse?.data || [];

  const handleAddPrinciple = () => {
    navigate({ to: '/rules/$id', params: { id: 'new' } });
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
        <Button className="gap-2" onClick={handleAddPrinciple}>
          <Plus className="h-4 w-4" />
          Add Principle
        </Button>
      </div>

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
      {!isLoading && !isError && <RuleList rules={rules} />}
    </div>
  );
}
