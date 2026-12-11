import { useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { useFAQs, type FAQ } from "@/api/faqs/faqs.query"
import { useCreateFAQ, useDeleteFAQ, useUpdateFAQ } from "@/api/faqs/faqs.mutation"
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
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown, ChevronUp, Edit, EllipsisVertical, Loader2, Plus, Trash } from "lucide-react"

const faqSchema = z.object({
    question: z.string().min(5, "Question must be at least 5 characters"),
    answer: z.string().min(10, "Answer must be at least 10 characters"),
})

type FAQFormData = z.infer<typeof faqSchema>

const formatTimestamp = (value?: string): string =>
    value
        ? new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
        : ""

export default function ManageFAQs() {
    const { data, isLoading, isError, error, refetch } = useFAQs()
    const createMutation = useCreateFAQ()
    const updateMutation = useUpdateFAQ()
    const deleteMutation = useDeleteFAQ()

    const faqs = data?.data ?? []

    const [addDialogOpen, setAddDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedFAQ, setSelectedFAQ] = useState<FAQ | null>(null)
    const [deletingFAQ, setDeletingFAQ] = useState<FAQ | null>(null)
    const [expandedId, setExpandedId] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FAQFormData>({
        resolver: zodResolver(faqSchema),
        defaultValues: { question: "", answer: "" },
    })

    const openAddDialog = () => {
        reset({ question: "", answer: "" })
        setAddDialogOpen(true)
    }

    const handleEditClick = (faq: FAQ) => {
        setSelectedFAQ(faq)
        reset({ question: faq.question, answer: faq.answer })
        setEditDialogOpen(true)
    }

    const handleAdd: SubmitHandler<FAQFormData> = async (data) => {
        try {
            await createMutation.mutateAsync(data)
            toast.success("FAQ created successfully")
            reset()
            setAddDialogOpen(false)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to create FAQ")
        }
    }

    const handleEdit: SubmitHandler<FAQFormData> = async (data) => {
        if (!selectedFAQ) return
        try {
            await updateMutation.mutateAsync({ id: selectedFAQ._id, data })
            toast.success("FAQ updated successfully")
            setEditDialogOpen(false)
            setSelectedFAQ(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to update FAQ")
        }
    }

    const handleDelete = async () => {
        if (!deletingFAQ) return
        try {
            await deleteMutation.mutateAsync(deletingFAQ._id)
            toast.success("FAQ deleted successfully")
            setDeletingFAQ(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to delete FAQ")
        }
    }

    const renderForm = (onSubmit: SubmitHandler<FAQFormData>, pending: boolean, idPrefix: string) => (
        <form
            onSubmit={handleSubmit(onSubmit, () =>
                toast.error("Please fix the highlighted fields before saving")
            )}
            className="space-y-6"
        >
            <Field>
                <FieldLabel htmlFor={`${idPrefix}-question`}>Question</FieldLabel>
                <Textarea
                    id={`${idPrefix}-question`}
                    placeholder="Enter the question"
                    rows={2}
                    {...register("question")}
                />
                <FieldError errors={errors.question ? [errors.question] : undefined} />
            </Field>

            <Field>
                <FieldLabel htmlFor={`${idPrefix}-answer`}>Answer</FieldLabel>
                <Textarea
                    id={`${idPrefix}-answer`}
                    placeholder="Enter the answer"
                    rows={4}
                    {...register("answer")}
                />
                <FieldError errors={errors.answer ? [errors.answer] : undefined} />
            </Field>

            <div className="flex justify-end pt-4">
                <Button type="submit" disabled={pending}>
                    {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Save
                </Button>
            </div>
        </form>
    )

    return (
        <div className="px-4 lg:px-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">FAQs</h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage frequently asked questions
                    </p>
                </div>
                <Button onClick={openAddDialog}>
                    <Plus className="h-4 w-4" />
                    Add FAQ
                </Button>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="flex flex-col gap-2 mt-4">
                    {[1, 2, 3, 4].map((n) => (
                        <Card key={n} className="rounded-xl">
                            <CardContent className="flex items-center justify-between p-4">
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-4 w-6" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Error */}
            {isError && (
                <Card className="mt-4">
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">
                            {error instanceof Error ? error.message : "Failed to load FAQs"}
                        </p>
                        <Button variant="outline" onClick={() => refetch()}>Retry</Button>
                    </CardContent>
                </Card>
            )}

            {/* Empty */}
            {!isLoading && !isError && faqs.length === 0 && (
                <Card className="mt-4">
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <p className="text-lg font-medium mb-2">No FAQs yet</p>
                        <p className="text-sm">Click "Add FAQ" to create your first entry</p>
                    </CardContent>
                </Card>
            )}

            {/* FAQ accordion list */}
            {!isLoading && !isError && faqs.length > 0 && (
                <div className="flex flex-col gap-2 mt-4">
                    {faqs.map((faq) => {
                        const isOpen = expandedId === faq._id
                        return (
                            <Card
                                key={faq._id}
                                className="rounded-xl overflow-hidden border shadow-sm transition-shadow hover:shadow-md"
                            >
                                {/* Question row */}
                                <div
                                    className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none"
                                    onClick={() => setExpandedId(isOpen ? null : faq._id)}
                                >
                                    <p className="text-sm font-semibold flex-1 leading-snug">
                                        {faq.question}
                                    </p>

                                    <div className="flex items-center gap-1 shrink-0">
                                        {/* Stop click propagation so the menu doesn't toggle accordion */}
                                        <div onClick={(e) => e.stopPropagation()}>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger className="p-1">
                                                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
                                                        <EllipsisVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent className="w-36" align="end">
                                                    <DropdownMenuItem onClick={() => handleEditClick(faq)}>
                                                        <Edit /> Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        variant="destructive"
                                                        onClick={() => setDeletingFAQ(faq)}
                                                    >
                                                        <Trash /> Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>

                                        {isOpen
                                            ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
                                            : <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                        }
                                    </div>
                                </div>

                                {/* Answer — visible when expanded */}
                                {isOpen && (
                                    <div className="border-t px-5 py-4">
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {faq.answer}
                                        </p>
                                        {faq.asked_on && (
                                            <p className="mt-3 text-[10px] text-muted-foreground">
                                                Added {formatTimestamp(faq.asked_on)}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </Card>
                        )
                    })}
                </div>
            )}

            {/* Add FAQ Dialog */}
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Add FAQ</DialogTitle>
                        <DialogDescription>Fill in the question and answer below</DialogDescription>
                    </DialogHeader>
                    {renderForm(handleAdd, createMutation.isPending, "add")}
                </DialogContent>
            </Dialog>

            {/* Edit FAQ Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Edit FAQ</DialogTitle>
                        <DialogDescription>Update the question and answer below</DialogDescription>
                    </DialogHeader>
                    {renderForm(handleEdit, updateMutation.isPending, "edit")}
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation */}
            <AlertDialog open={!!deletingFAQ} onOpenChange={(open) => !open && setDeletingFAQ(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete this FAQ. This action cannot be undone.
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
