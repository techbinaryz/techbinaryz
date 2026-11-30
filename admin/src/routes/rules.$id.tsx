import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { authStorage } from '@/lib/auth-storage'
import { RuleForm } from '@/components/rules/RuleForm'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/rules/$id')({
  component: RouteComponent,
  beforeLoad: () => {
    if (typeof window !== "undefined" && !authStorage.isAuthenticated()) {
      throw redirect({ to: '/login' })
    }
  },
})

function RouteComponent() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const isNew = id === 'new'

  const handleSuccess = () => {
    navigate({ to: '/rules' })
  }

  const handleCancel = () => {
    navigate({ to: '/rules' })
  }

  return (
    <div className="px-4 lg:px-6 py-6">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          className="mb-4 gap-2"
          onClick={() => navigate({ to: '/rules' })}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Core Principles
        </Button>
        <h1 className="text-3xl font-bold">
          {isNew ? 'Create New Principle' : 'Edit Principle'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {isNew
            ? 'Add a new principle to display on the portfolio\'s About Us page'
            : 'Update the principle details'}
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl">
        <RuleForm
          ruleId={isNew ? undefined : id}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  )
}
