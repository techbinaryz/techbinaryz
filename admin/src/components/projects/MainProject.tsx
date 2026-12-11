import { useState } from "react"
import { Controller, useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Plus } from "lucide-react"
import { toast } from "sonner"
import { useCreateProject } from "@/api/projects/projects.mutation"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { CurrentProjects } from "./CurrentProjects"
import {
    PROJECT_CATEGORIES,
    PROJECT_STATUSES,
    formatEnumValue,
    parseFeatures,
    projectSchema,
    type ProjectFormData,
} from "./ProjectForm"

export default function MainProject() {
    const [addDialogOpen, setAddDialogOpen] = useState(false)
    const createMutation = useCreateProject()

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<ProjectFormData>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            title: "",
            client_name: "",
            status: "planning",
            category: "web_development",
            start_date: "",
            short_description: "",
            features: "",
            description: "",
        },
    })

    const onSubmit: SubmitHandler<ProjectFormData> = async (data) => {
        try {
            await createMutation.mutateAsync({ ...data, features: parseFeatures(data.features) })
            toast.success("Project created successfully")
            reset()
            setAddDialogOpen(false)
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Failed to create project")
        }
    }

    return (
        <div className="px-4 lg:px-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Projects</h1>
                    <p className="mt-2 text-muted-foreground">Analytics content coming soon...</p>
                </div>
                <Button onClick={() => setAddDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Project
                </Button>
            </div>
            <CurrentProjects />

            {/* Add Project Dialog */}
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto top-1/2 -translate-y-1/2">
                    <DialogHeader>
                        <DialogTitle>Add Project</DialogTitle>
                        <DialogDescription>
                            Fill in the project details below
                        </DialogDescription>
                    </DialogHeader>

                    <form
                        onSubmit={handleSubmit(onSubmit, () =>
                            toast.error("Please fix the highlighted fields before adding the project")
                        )}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            {/* Project Name */}
                            <Field>
                                <FieldLabel htmlFor="title">Project Name</FieldLabel>
                                <Input
                                    id="title"
                                    placeholder="Enter project name"
                                    {...register("title")}
                                />
                                <FieldError errors={errors.title ? [errors.title] : undefined} />
                            </Field>

                            {/* Client */}
                            <Field>
                                <FieldLabel htmlFor="client_name">Client</FieldLabel>
                                <Input
                                    id="client_name"
                                    placeholder="Enter client name"
                                    {...register("client_name")}
                                />
                                <FieldError errors={errors.client_name ? [errors.client_name] : undefined} />
                            </Field>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Status */}
                            <Field>
                                <FieldLabel htmlFor="status">Status</FieldLabel>
                                <Controller
                                    control={control}
                                    name="status"
                                    render={({ field }) => (
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger id="status" className="w-full">
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {PROJECT_STATUSES.map((status) => (
                                                    <SelectItem key={status} value={status}>
                                                        {formatEnumValue(status)}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                                <FieldError errors={errors.status ? [errors.status] : undefined} />
                            </Field>

                            {/* Category */}
                            <Field>
                                <FieldLabel htmlFor="category">Category</FieldLabel>
                                <Controller
                                    control={control}
                                    name="category"
                                    render={({ field }) => (
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger id="category" className="w-full">
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {PROJECT_CATEGORIES.map((category) => (
                                                    <SelectItem key={category} value={category}>
                                                        {formatEnumValue(category)}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                                <FieldError errors={errors.category ? [errors.category] : undefined} />
                            </Field>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Start Date */}
                            <Field>
                                <FieldLabel htmlFor="start_date">Start Date</FieldLabel>
                                <Input
                                    id="start_date"
                                    type="date"
                                    {...register("start_date")}
                                />
                                <FieldError errors={errors.start_date ? [errors.start_date] : undefined} />
                            </Field>
                        </div>

                        {/* Sub Topic */}
                        <Field>
                            <FieldLabel htmlFor="short_description">Sub Topic</FieldLabel>
                            <Input
                                id="short_description"
                                placeholder="Enter a short sub topic"
                                {...register("short_description")}
                            />
                            <FieldError errors={errors.short_description ? [errors.short_description] : undefined} />
                        </Field>

                        {/* Description */}
                        <Field>
                            <FieldLabel htmlFor="description">Description</FieldLabel>
                            <Textarea
                                id="description"
                                placeholder="Enter project description"
                                rows={4}
                                {...register("description")}
                            />
                            <FieldError errors={errors.description ? [errors.description] : undefined} />
                        </Field>

                        {/* Features */}
                        <Field>
                            <FieldLabel htmlFor="features">Features</FieldLabel>
                            <Textarea
                                id="features"
                                placeholder="Enter features, one per line"
                                rows={3}
                                {...register("features")}
                            />
                            <FieldError errors={errors.features ? [errors.features] : undefined} />
                        </Field>

                        <div className="flex justify-end gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setAddDialogOpen(false)}
                                disabled={createMutation.isPending}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={createMutation.isPending}>
                                {createMutation.isPending && (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                )}
                                Add Project
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
