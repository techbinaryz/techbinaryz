import { useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { useRules, type Rule } from "@/api/rules/rules.query"
import { useCreateRule, useDeleteRule, useUpdateRule } from "@/api/rules/rules.mutation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Edit, EllipsisVertical, Loader2, Plus, Trash } from "lucide-react"

const ruleSchema = z.object({
    title: z.string().min(2, "Title must be at least 2 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
})

type RuleFormData = z.infer<typeof ruleSchema>

const formatTimestamp = (value?: string): string =>
    value
        ? new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
        : ""

const hasBeenEdited = (rule: Rule): boolean => {
    if (!rule.created_at || !rule.updated_at) return false
    // Mongoose sets updated_at equal to created_at on creation,
    // so treat a meaningful difference as "edited at least once"
    return new Date(rule.updated_at).getTime() - new Date(rule.created_at).getTime() > 1000
}

export default function CorePrinciples() {
    const { data, isLoading, isError, error, refetch } = useRules()
    const createMutation = useCreateRule()
    const updateMutation = useUpdateRule()
    const deleteMutation = useDeleteRule()

    const rules = data?.data ?? []

    const [addDialogOpen, setAddDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedRule, setSelectedRule] = useState<Rule | null>(null)
    const [deletingRule, setDeletingRule] = useState<Rule | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<RuleFormData>({
        resolver: zodResolver(ruleSchema),
        defaultValues: { title: "", description: "" },
    })

    const openAddDialog = () => {
        reset({ title: "", description: "" })
        setAddDialogOpen(true)
    }

    const handleAdd: SubmitHandler<RuleFormData> = async (data) => {
        try {
            await createMutation.mutateAsync(data)
            toast.success("Principle created successfully")
            reset()
            setAddDialogOpen(false)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to create principle")
        }
    }

    const handleEditClick = (rule: Rule) => {
        setSelectedRule(rule)
        reset({ title: rule.title, description: rule.description })
        setEditDialogOpen(true)
    }

    const handleEdit: SubmitHandler<RuleFormData> = async (data) => {
        if (!selectedRule) return
        try {
            await updateMutation.mutateAsync({ id: selectedRule._id, data })
            toast.success("Principle updated successfully")
            setEditDialogOpen(false)
            setSelectedRule(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to update principle")
        }
    }

    const handleDelete = async () => {
        if (!deletingRule) return
        try {
            await deleteMutation.mutateAsync(deletingRule._id)
            toast.success("Principle deleted successfully")
            setDeletingRule(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to delete principle")
        }
    }

    const renderForm = (onSubmit: SubmitHandler<RuleFormData>, pending: boolean, title: string) => (
        <form
            onSubmit={handleSubmit(onSubmit, () =>
                toast.error("Please fix the highlighted fields before saving")
            )}
            className="space-y-6"
        >
            <Field>
                <FieldLabel htmlFor={`${title}-title`}>Title</FieldLabel>
                <Input
                    id={`${title}-title`}
                    placeholder="Enter principle title"
                    {...register("title")}
                />
                <FieldError errors={errors.title ? [errors.title] : undefined} />
            </Field>

            <Field>
                <FieldLabel htmlFor={`${title}-description`}>Description</FieldLabel>
                <Textarea
                    id={`${title}-description`}
                    placeholder="Enter principle description"
                    rows={4}
                    {...register("description")}
                />
                <FieldError errors={errors.description ? [errors.description] : undefined} />
            </Field>

            <div className="flex justify-end gap-3 pt-4">
                <Button type="submit" disabled={pending}>
                    {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Save
                </Button>
            </div>
        </form>
    )

    return (
        <div className="px-4 lg:px-6 py-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Core Principles</h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage the principles displayed on the portfolio's About Us page
                    </p>
                </div>
                <Button onClick={openAddDialog}>
                    <Plus className="h-4 w-4" />
                    Add Principle
                </Button>
            </div>

            {/* Loading State */}
            {isLoading && (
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
            )}

            {/* Error State */}
            {isError && (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">
                            {error instanceof Error ? error.message : "Failed to load principles"}
                        </p>
                        <Button variant="outline" onClick={() => refetch()}>
                            Retry
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Empty State */}
            {!isLoading && !isError && rules.length === 0 && (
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
            )}

            {/* Rules grid */}
            {!isLoading && !isError && rules.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
                    {rules.map((rule) => (
                        <Card
                            key={rule._id}
                            className="flex flex-col gap-0 overflow-hidden rounded-2xl border shadow-sm hover:shadow-md transition-shadow"
                        >
                            {/* Card body */}
                            <CardContent className="flex-1 flex flex-col gap-3 p-5 pb-4">
                                {/* Top row: title + menu, no extra top gap */}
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
                                            <DropdownMenuItem onClick={() => handleEditClick(rule)}>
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

                                {/* Description — 2-line clamp */}
                                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                                    {rule.description}
                                </p>
                            </CardContent>

                            {/* Footer — full-width divider, timestamp */}
                            <div className="flex items-center border-t px-5 py-3">
                                <p className="text-[10px] text-muted-foreground shrink-0">
                                    {hasBeenEdited(rule)
                                        ? `Edited ${formatTimestamp(rule.updated_at ?? rule.updatedAt)}`
                                        : `Created ${formatTimestamp(rule.created_at ?? rule.createdAt)}`}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Add Principle Dialog */}
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Add Principle</DialogTitle>
                        <DialogDescription>
                            Fill in the principle details below
                        </DialogDescription>
                    </DialogHeader>
                    {renderForm(handleAdd, createMutation.isPending, "add")}
                </DialogContent>
            </Dialog>

            {/* Edit Principle Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Edit Principle</DialogTitle>
                        <DialogDescription>
                            Update the principle details below
                        </DialogDescription>
                    </DialogHeader>
                    {renderForm(handleEdit, updateMutation.isPending, "edit")}
                </DialogContent>
            </Dialog>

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
                        <Button
                            onClick={handleDelete}
                            disabled={deleteMutation.isPending}
                            className="bg-destructive hover:bg-destructive/90"
                        >
                            {deleteMutation.isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Delete
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
