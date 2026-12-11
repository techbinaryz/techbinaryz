import { useState } from "react"
import { Controller, useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useServices, type Service } from "@/api/services/services.query"
import { useCreateService, useDeleteService, useUpdateService } from "@/api/services/services.mutation"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/reui/badge"
import { Edit, EllipsisVertical, Loader2, Plus, Trash } from "lucide-react"
import {
    PRICING_TYPES,
    SERVICE_CATEGORIES,
    featuresToText,
    formatEnumValue,
    formatTimestamp,
    parseFeatures,
    serviceSchema,
    type ServiceFormData,
} from "./ServiceForm"

const hasBeenEdited = (service: Service): boolean => {
    if (!service.created_at || !service.updated_at) return false
    // Mongoose sets updated_at equal to created_at on creation,
    // so treat a meaningful difference as "edited at least once"
    return new Date(service.updated_at).getTime() - new Date(service.created_at).getTime() > 1000
}

export default function ManageServices() {
    const { data, isLoading, isError, error, refetch } = useServices()
    const createMutation = useCreateService()
    const updateMutation = useUpdateService()
    const deleteMutation = useDeleteService()

    const services = data?.data ?? []

    const [addDialogOpen, setAddDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedService, setSelectedService] = useState<Service | null>(null)
    const [deletingService, setDeletingService] = useState<Service | null>(null)

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<ServiceFormData>({
        resolver: zodResolver(serviceSchema),
        defaultValues: {
            name: "",
            short_description: "",
            category: "web_development",
            pricing_type: "contact",
            starting_price: undefined,
            currency: "",
            duration_estimate: "",
            features: "",
            description: "",
        },
    })

    const openAddDialog = () => {
        reset({
            name: "",
            short_description: "",
            category: "web_development",
            pricing_type: "contact",
            starting_price: undefined,
            currency: "",
            duration_estimate: "",
            features: "",
            description: "",
        })
        setAddDialogOpen(true)
    }

    const handleEditClick = (service: Service) => {
        setSelectedService(service)
        reset({
            name: service.name,
            short_description: service.short_description ?? "",
            category: SERVICE_CATEGORIES.includes(service.category as never)
                ? service.category
                : "other",
            pricing_type: PRICING_TYPES.includes(service.pricing_type as never)
                ? service.pricing_type
                : "contact",
            starting_price: service.starting_price,
            currency: service.currency ?? "",
            duration_estimate: service.duration_estimate ?? "",
            features: featuresToText(service.features),
            description: service.description,
        })
        setEditDialogOpen(true)
    }

    const handleAdd: SubmitHandler<ServiceFormData> = async (data) => {
        try {
            await createMutation.mutateAsync({ ...data, features: parseFeatures(data.features) })
            toast.success("Service created successfully")
            reset()
            setAddDialogOpen(false)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to create service")
        }
    }

    const handleEdit: SubmitHandler<ServiceFormData> = async (data) => {
        if (!selectedService) return
        try {
            await updateMutation.mutateAsync({
                id: selectedService._id,
                data: { ...data, features: parseFeatures(data.features) },
            })
            toast.success("Service updated successfully")
            setEditDialogOpen(false)
            setSelectedService(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to update service")
        }
    }

    const handleDelete = async () => {
        if (!deletingService) return
        try {
            await deleteMutation.mutateAsync(deletingService._id)
            toast.success("Service deleted successfully")
            setDeletingService(null)
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to delete service")
        }
    }

    const renderForm = (onSubmit: SubmitHandler<ServiceFormData>, pending: boolean, idPrefix: string) => (
        <form
            onSubmit={handleSubmit(onSubmit, () =>
                toast.error("Please fix the highlighted fields before saving")
            )}
            className="space-y-6"
        >
            <div className="grid grid-cols-2 gap-4">
                {/* Service Name */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-name`}>Service Name</FieldLabel>
                    <Input
                        id={`${idPrefix}-name`}
                        placeholder="Enter service name"
                        {...register("name")}
                    />
                    <FieldError errors={errors.name ? [errors.name] : undefined} />
                </Field>

                {/* Sub Topic */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-short_description`}>Sub Topic</FieldLabel>
                    <Input
                        id={`${idPrefix}-short_description`}
                        placeholder="Enter a short sub topic"
                        {...register("short_description")}
                    />
                    <FieldError errors={errors.short_description ? [errors.short_description] : undefined} />
                </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-category`}>Category</FieldLabel>
                    <Controller
                        control={control}
                        name="category"
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger id={`${idPrefix}-category`} className="w-full">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {SERVICE_CATEGORIES.map((category) => (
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

                {/* Pricing Type */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-pricing_type`}>Pricing Type</FieldLabel>
                    <Controller
                        control={control}
                        name="pricing_type"
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger id={`${idPrefix}-pricing_type`} className="w-full">
                                    <SelectValue placeholder="Select pricing type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {PRICING_TYPES.map((pricing) => (
                                        <SelectItem key={pricing} value={pricing}>
                                            {formatEnumValue(pricing)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    <FieldError errors={errors.pricing_type ? [errors.pricing_type] : undefined} />
                </Field>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {/* Starting Price */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-starting_price`}>Starting Price</FieldLabel>
                    <Input
                        id={`${idPrefix}-starting_price`}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Optional"
                        {...register("starting_price", {
                            setValueAs: (v) => (v === "" || v === null ? undefined : Number(v)),
                        })}
                    />
                    <FieldError errors={errors.starting_price ? [errors.starting_price] : undefined} />
                </Field>

                {/* Currency */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-currency`}>Currency</FieldLabel>
                    <Input
                        id={`${idPrefix}-currency`}
                        placeholder="e.g., USD"
                        {...register("currency")}
                    />
                    <FieldError errors={errors.currency ? [errors.currency] : undefined} />
                </Field>

                {/* Duration Estimate */}
                <Field>
                    <FieldLabel htmlFor={`${idPrefix}-duration_estimate`}>Duration</FieldLabel>
                    <Input
                        id={`${idPrefix}-duration_estimate`}
                        placeholder="e.g., 4-6 weeks"
                        {...register("duration_estimate")}
                    />
                    <FieldError errors={errors.duration_estimate ? [errors.duration_estimate] : undefined} />
                </Field>
            </div>

            {/* Description */}
            <Field>
                <FieldLabel htmlFor={`${idPrefix}-description`}>Description</FieldLabel>
                <Textarea
                    id={`${idPrefix}-description`}
                    placeholder="Enter service description"
                    rows={4}
                    {...register("description")}
                />
                <FieldError errors={errors.description ? [errors.description] : undefined} />
            </Field>

            {/* Features */}
            <Field>
                <FieldLabel htmlFor={`${idPrefix}-features`}>Features</FieldLabel>
                <Textarea
                    id={`${idPrefix}-features`}
                    placeholder="Enter features, one per line"
                    rows={3}
                    {...register("features")}
                />
                <FieldError errors={errors.features ? [errors.features] : undefined} />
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
        <div className="px-4 lg:px-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Services</h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage the services offered by TechBinaryz
                    </p>
                </div>
                <Button onClick={openAddDialog}>
                    <Plus className="h-4 w-4" />
                    Add Service
                </Button>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 my-2">
                    {[1, 2, 3, 4].map((n) => (
                        <Card key={n}>
                            <CardContent className="flex flex-col gap-2 py-4">
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-3 w-1/2" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Error State */}
            {isError && (
                <Card className="my-2">
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">
                            {error instanceof Error ? error.message : "Failed to load services"}
                        </p>
                        <Button variant="outline" onClick={() => refetch()}>
                            Retry
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Empty State */}
            {!isLoading && !isError && services.length === 0 && (
                <Card className="my-2">
                    <CardContent className="py-12">
                        <div className="text-center text-muted-foreground">
                            <p className="text-lg font-medium mb-2">No services yet</p>
                            <p className="text-sm">
                                Click "Add Service" to create your first service
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Services List */}
            {!isLoading && !isError && services.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 my-2">
                    {services.map((service) => (
                        <Card key={service._id} className="relative">
                            <CardContent className="py-4 pr-10">
                                <div className="flex items-center gap-1 flex-wrap">
                                    <Badge variant="secondary" className="text-xs">
                                        {formatEnumValue(service.category) || "Other"}
                                    </Badge>
                                    <Badge variant="outline" className="text-xs">
                                        {formatEnumValue(service.pricing_type) || "Contact"}
                                    </Badge>
                                </div>

                                <p className="mt-2 text-sm font-medium line-clamp-1">
                                    {service.name}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                    {service.short_description || service.description}
                                </p>

                                {service.starting_price != null && (
                                    <p className="mt-2 text-xs font-medium">
                                        From {service.starting_price} {service.currency || ""}
                                    </p>
                                )}

                                <div className="mt-3 border-t pt-2 flex flex-col gap-0.5">
                                    <p className="text-[10px] text-muted-foreground">
                                        Created {formatTimestamp(service.created_at)}
                                    </p>
                                    {hasBeenEdited(service) && (
                                        <p className="text-[10px] text-muted-foreground">
                                            Last modified {formatTimestamp(service.updated_at)}
                                        </p>
                                    )}
                                </div>
                            </CardContent>

                            <DropdownMenu>
                                <DropdownMenuTrigger className="absolute top-2 right-2">
                                    <Button variant="ghost" size="icon-sm">
                                        <EllipsisVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-36" align="end">
                                    <DropdownMenuItem onClick={() => handleEditClick(service)}>
                                        <Edit /> Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => setDeletingService(service)}
                                    >
                                        <Trash /> Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </Card>
                    ))}
                </div>
            )}

            {/* Add Service Dialog */}
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto top-1/2 -translate-y-1/2">
                    <DialogHeader>
                        <DialogTitle>Add Service</DialogTitle>
                        <DialogDescription>
                            Fill in the service details below
                        </DialogDescription>
                    </DialogHeader>
                    {renderForm(handleAdd, createMutation.isPending, "add")}
                </DialogContent>
            </Dialog>

            {/* Edit Service Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto top-1/2 -translate-y-1/2">
                    <DialogHeader>
                        <DialogTitle>Edit Service</DialogTitle>
                        <DialogDescription>
                            Update the service details below
                        </DialogDescription>
                    </DialogHeader>
                    {renderForm(handleEdit, updateMutation.isPending, "edit")}
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={!!deletingService} onOpenChange={(open) => !open && setDeletingService(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete "{deletingService?.name}". This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
                        <Button
                            onClick={handleDelete}
                            disabled={deleteMutation.isPending}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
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
