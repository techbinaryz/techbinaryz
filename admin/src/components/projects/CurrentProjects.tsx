import { useState } from "react"
import { Controller, useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useProjects, type Project } from "@/api/projects/projects.query"
import { useDeleteProject, useUpdateProject } from "@/api/projects/projects.mutation"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { BellIcon, Book, ChevronRight, Edit, EllipsisVertical, Loader2, Pin, PinOff, Trash } from 'lucide-react'
import { Badge } from "../reui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Field, FieldError, FieldLabel } from "../ui/field"
import {
    PROJECT_CATEGORIES,
    PROJECT_STATUSES,
    featuresToText,
    formatEnumValue,
    parseFeatures,
    projectSchema,
    type ProjectFormData,
} from "./ProjectForm"

export function CurrentProjects() {
    const { data, isLoading, isError, error, refetch } = useProjects()
    const updateMutation = useUpdateProject()
    const deleteMutation = useDeleteProject()

    const projects = data?.data ?? []

    const [pinnedProjects, setPinnedProjects] = useState<string[]>([])
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [deletingProject, setDeletingProject] = useState<Project | null>(null)

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<ProjectFormData>({
        resolver: zodResolver(projectSchema),
    })

    const togglePin = (id: string) => {
        if (pinnedProjects.includes(id)) {
            setPinnedProjects(pinnedProjects.filter(p => p !== id))
        } else {
            setPinnedProjects([...pinnedProjects, id])
        }
    }

    const handleEditClick = (project: Project) => {
        setSelectedProject(project)
        // Sanitize legacy status/category values so enum validation passes
        const status = PROJECT_STATUSES.includes(project.status as never)
            ? project.status
            : "planning"
        const category = PROJECT_CATEGORIES.includes(project.category as never)
            ? project.category
            : "other"
        reset({
            title: project.title,
            client_name: project.client_name ?? "",
            status,
            category,
            start_date: project.start_date ? project.start_date.slice(0, 10) : "",
            short_description: project.short_description ?? "",
            features: featuresToText(project.features),
            description: project.description,
        })
        setEditDialogOpen(true)
    }

    const onSubmit: SubmitHandler<ProjectFormData> = async (formData) => {
        if (!selectedProject) return
        try {
            await updateMutation.mutateAsync({ id: selectedProject._id, data: { ...formData, features: parseFeatures(formData.features) } })
            toast.success("Project updated successfully")
            setEditDialogOpen(false)
            setSelectedProject(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to update project")
        }
    }

    const handleDelete = async () => {
        if (!deletingProject) return
        try {
            await deleteMutation.mutateAsync(deletingProject._id)
            toast.success("Project deleted successfully")
            setDeletingProject(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to delete project")
        }
    }

    if (isLoading) {
        return (
            <div className="grid grid-cols-3 my-2 gap-4">
                {[1, 2, 3].map((n) => (
                    <Card key={n} className="w-full max-w-xs overflow-hidden pt-0">
                        <Skeleton className="h-48 w-full rounded-none" />
                        <CardContent className="flex flex-col gap-4 pt-4">
                            <Skeleton className="h-5 w-24" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-9 w-full" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }

    if (isError) {
        return (
            <Card className="my-2">
                <CardContent className="flex flex-col items-center gap-3 py-12">
                    <p className="text-sm text-destructive">
                        {error instanceof Error ? error.message : "Failed to load projects"}
                    </p>
                    <Button variant="outline" onClick={() => refetch()}>
                        Retry
                    </Button>
                </CardContent>
            </Card>
        )
    }

    if (projects.length === 0) {
        return (
            <Card className="my-2">
                <CardContent className="py-12">
                    <div className="text-center text-muted-foreground">
                        <p className="text-lg font-medium mb-2">No projects yet</p>
                        <p className="text-sm">
                            Click "Add Project" to create your first project
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <>
            <div className="grid grid-cols-3 my-2 gap-4">
                {projects.map((project) => {
                    const isPinned = pinnedProjects.includes(project._id)

                    return (
                        <Card key={project._id} className="w-full max-w-xs overflow-hidden pt-0">
                            <div className="relative h-48 w-full overflow-hidden">
                                <img
                                    src={project.image || "16:9.png"}
                                    alt={project.title}
                                    width={1000}
                                    height={800}
                                    className="h-full w-full object-cover"
                                />
                                {isPinned ? (
                                    <>
                                        <Badge variant="outline" className="absolute top-3 left-4">
                                            <PinOff />
                                        </Badge>
                                        <Badge variant="outline" className="absolute top-3 left-10">
                                            <BellIcon aria-hidden="true" />
                                            {formatEnumValue(project.status) || "Planning"}
                                        </Badge>
                                    </>
                                ) : (
                                    <Badge variant="outline" className="absolute top-3 left-4">
                                        <BellIcon aria-hidden="true" />
                                        {formatEnumValue(project.status) || "Planning"}
                                    </Badge>
                                )}

                                <DropdownMenu>
                                    <DropdownMenuTrigger className="absolute top-3 right-4">
                                        <Button variant="secondary" size="icon">
                                            <EllipsisVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent className="w-40" align="end">
                                        <DropdownMenuGroup>
                                            <DropdownMenuLabel>Manage</DropdownMenuLabel>
                                            {isPinned ? (
                                                <DropdownMenuItem onClick={() => togglePin(project._id)}>
                                                    <PinOff /> Unpin
                                                </DropdownMenuItem>
                                            ) : (
                                                <DropdownMenuItem onClick={() => togglePin(project._id)}>
                                                    <Pin /> Pin
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuItem onClick={() => handleEditClick(project)}>
                                                <Edit /> Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem><Book /> Read More</DropdownMenuItem>
                                        </DropdownMenuGroup>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuGroup>
                                            <DropdownMenuItem
                                                variant="destructive"
                                                onClick={() => setDeletingProject(project)}
                                            >
                                                <Trash /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <CardContent className="flex flex-col gap-4 pt-4">
                                <div className="flex items-center justify-between gap-5">
                                    <div className="flex items-center gap-1">
                                        <Badge variant="secondary">
                                            {project.client_name || "Internal"}
                                        </Badge>
                                    </div>
                                </div>

                                {project.short_description && (
                                    <p className="text-xs text-muted-foreground line-clamp-1">
                                        {project.short_description}
                                    </p>
                                )}

                                <p className="text-foreground text-sm line-clamp-3">
                                    {project.description}
                                </p>

                                {project.live_url ? (
                                    <a
                                        href={project.live_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={buttonVariants()}
                                    >
                                        Get Started
                                        <ChevronRight aria-hidden="true" />
                                    </a>
                                ) : (
                                    <Button variant="outline" disabled>
                                        Get Started
                                        <ChevronRight aria-hidden="true" />
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* Edit Project Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto top-1/2 -translate-y-1/2">
                    <DialogHeader>
                        <DialogTitle>Edit Project</DialogTitle>
                        <DialogDescription>
                            Update the project details below
                        </DialogDescription>
                    </DialogHeader>

                    <form
                        onSubmit={handleSubmit(onSubmit, () =>
                            toast.error("Please fix the highlighted fields before saving")
                        )}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            {/* Project Name */}
                            <Field>
                                <FieldLabel htmlFor="edit-title">Project Name</FieldLabel>
                                <Input
                                    id="edit-title"
                                    placeholder="Enter project name"
                                    {...register("title")}
                                />
                                <FieldError errors={errors.title ? [errors.title] : undefined} />
                            </Field>

                            {/* Client */}
                            <Field>
                                <FieldLabel htmlFor="edit-client_name">Client</FieldLabel>
                                <Input
                                    id="edit-client_name"
                                    placeholder="Enter client name"
                                    {...register("client_name")}
                                />
                                <FieldError errors={errors.client_name ? [errors.client_name] : undefined} />
                            </Field>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Status */}
                            <Field>
                                <FieldLabel htmlFor="edit-status">Status</FieldLabel>
                                <Controller
                                    control={control}
                                    name="status"
                                    render={({ field }) => (
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger id="edit-status" className="w-full">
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
                                <FieldLabel htmlFor="edit-category">Category</FieldLabel>
                                <Controller
                                    control={control}
                                    name="category"
                                    render={({ field }) => (
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger id="edit-category" className="w-full">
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
                                <FieldLabel htmlFor="edit-start_date">Start Date</FieldLabel>
                                <Input
                                    id="edit-start_date"
                                    type="date"
                                    {...register("start_date")}
                                />
                                <FieldError errors={errors.start_date ? [errors.start_date] : undefined} />
                            </Field>
                        </div>

                        {/* Sub Topic */}
                        <Field>
                            <FieldLabel htmlFor="edit-short_description">Sub Topic</FieldLabel>
                            <Input
                                id="edit-short_description"
                                placeholder="Enter a short sub topic"
                                {...register("short_description")}
                            />
                            <FieldError errors={errors.short_description ? [errors.short_description] : undefined} />
                        </Field>

                        {/* Description */}
                        <Field>
                            <FieldLabel htmlFor="edit-description">Description</FieldLabel>
                            <Textarea
                                id="edit-description"
                                placeholder="Enter project description"
                                rows={4}
                                {...register("description")}
                            />
                            <FieldError errors={errors.description ? [errors.description] : undefined} />
                        </Field>

                        {/* Features */}
                        <Field>
                            <FieldLabel htmlFor="edit-features">Features</FieldLabel>
                            <Textarea
                                id="edit-features"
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
                                onClick={() => setEditDialogOpen(false)}
                                disabled={updateMutation.isPending}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={updateMutation.isPending}>
                                {updateMutation.isPending && (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                )}
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={!!deletingProject} onOpenChange={(open) => !open && setDeletingProject(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete "{deletingProject?.title}". This action cannot be undone.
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
    )
}
