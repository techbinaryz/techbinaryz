import { useForm } from "react-hook-form";
import { useCreateRule, useUpdateRule, type CreateRuleRequest } from "@/api/rules/rules.mutation";
import { useRule } from "@/api/rules/rules.query";
import type { Rule } from "@/api/rules/rules.query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useEffect } from "react";

interface RuleFormProps {
  rule?: Rule;
  ruleId?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const categories = [
  { value: "security", label: "Security" },
  { value: "general", label: "General" },
  { value: "user_conduct", label: "User Conduct" },
  { value: "privacy", label: "Privacy" },
  { value: "content", label: "Content" },
  { value: "other", label: "Other" },
];

export function RuleForm({ rule: ruleProp, ruleId, onSuccess, onCancel }: RuleFormProps) {
  const createMutation = useCreateRule();
  const updateMutation = useUpdateRule();
  
  // Fetch rule if ruleId is provided
  const { data: ruleResponse, isLoading: isLoadingRule } = useRule(ruleId ?? '');
  const rule = ruleProp || ruleResponse?.data;
  const isEditing = !!rule;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CreateRuleRequest>({
    defaultValues: {
      title: rule?.title || "",
      description: rule?.description || "",
      category: rule?.category || "general",
      display_order: rule?.display_order ?? rule?.priority ?? 0,
      is_active: rule?.is_active ?? rule?.active ?? true,
    },
  });

  const activeValue = watch("is_active");
  const categoryValue = watch("category");

  // Update form when rule prop changes
  useEffect(() => {
    if (rule) {
      setValue("title", rule.title);
      setValue("description", rule.description);
      setValue("category", rule.category || "general");
      setValue("display_order", rule.display_order ?? rule.priority ?? 0);
      setValue("is_active", rule.is_active ?? rule.active ?? true);
    }
  }, [rule, setValue]);

  const onSubmit = async (data: CreateRuleRequest) => {
    console.log('Form submitted with data:', data);
    
    try {
      if (isEditing && rule) {
        console.log('Updating rule:', rule._id);
        const result = await updateMutation.mutateAsync({
          id: rule._id,
          data,
        });
        console.log('Update result:', result);
        toast.success("Principle updated successfully");
      } else {
        console.log('Creating new rule...');
        const result = await createMutation.mutateAsync(data);
        console.log('Create result:', result);
        toast.success("Principle created successfully");
        // Reset form after creating new principle
        reset();
      }
      onSuccess?.();
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  if (isLoadingRule) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          placeholder="e.g., Security First"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Describe this principle..."
          rows={4}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select
          value={categoryValue ?? undefined}
          onValueChange={(value) => setValue("category", value as any)}
        >
          <SelectTrigger id="category">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Display Order */}
      <div className="space-y-2">
        <Label htmlFor="display_order">
          Display Order
        </Label>
        <Input
          id="display_order"
          type="number"
          placeholder="0"
          {...register("display_order", { valueAsNumber: true })}
        />
        <p className="text-xs text-muted-foreground">
          Lower numbers appear first (0, 1, 2...)
        </p>
      </div>

      {/* Active Toggle */}
      <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
        <div className="space-y-0.5">
          <Label htmlFor="is_active">Active Status</Label>
          <p className="text-sm text-muted-foreground">
            Only active principles are displayed on the portfolio
          </p>
        </div>
        <Switch
          id="is_active"
          checked={activeValue}
          onCheckedChange={(checked: boolean) => setValue("is_active", checked)}
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Update" : "Create"} Principle
        </Button>
      </div>
    </form>
  );
}
