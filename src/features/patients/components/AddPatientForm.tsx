import { memo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card } from '../../../components/ui/Card'
import { Input } from '../../../components/ui/Input'
import { Button } from '../../../components/ui/Button'
import type { NewPatientInput } from '../types/patient.types'

const addPatientSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(120, 'Full name is too long.'),
  condition: z
    .string()
    .trim()
    .min(2, 'Condition must be at least 2 characters.')
    .max(120, 'Condition is too long.'),
  riskLevel: z.enum(['Low', 'Medium', 'High'], {
    message: 'Please select a risk level.',
  }),
  lastVisit: z
    .string()
    .min(1, 'Last visit date is required.')
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: 'Last visit date is invalid.',
    }),
})

interface AddPatientFormProps {
  onSubmitPatient: (values: NewPatientInput) => Promise<boolean> | boolean
  onCancel?: () => void
  isSubmitting?: boolean
  submitError?: string | null
  submitSuccess?: string | null
}

const defaultValues: NewPatientInput = {
  fullName: '',
  condition: '',
  riskLevel: 'Low',
  lastVisit: '',
}

export const AddPatientForm = memo(
  ({
    onSubmitPatient,
    onCancel,
    isSubmitting = false,
    submitError = null,
    submitSuccess = null,
  }: AddPatientFormProps) => {
    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm<NewPatientInput>({
      resolver: zodResolver(addPatientSchema),
      mode: 'onBlur',
      defaultValues,
    })

    const handleValidSubmit = async (values: NewPatientInput) => {
      const isSuccess = await onSubmitPatient(values)
      if (isSuccess) {
        reset(defaultValues)
      }
    }

    return (
      <Card className="space-y-4 border-none p-0 shadow-none">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Add Patient</h2>
          <p className="mt-1 text-sm text-slate-600">
            Create a patient record to update operations in real time.
          </p>
        </div>

        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(handleValidSubmit)}>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="fullName">
              Full Name
            </label>
            <Input id="fullName" placeholder="Enter patient name" {...register('fullName')} />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="condition">
              Condition
            </label>
            <Input id="condition" placeholder="e.g. Hypertension" {...register('condition')} />
            {errors.condition && (
              <p className="mt-1 text-xs text-rose-600">{errors.condition.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="riskLevel">
              Risk Level
            </label>
            <select
              id="riskLevel"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              {...register('riskLevel')}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            {errors.riskLevel && (
              <p className="mt-1 text-xs text-rose-600">{errors.riskLevel.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="lastVisit">
              Last Visit
            </label>
            <Input id="lastVisit" type="date" {...register('lastVisit')} />
            {errors.lastVisit && (
              <p className="mt-1 text-xs text-rose-600">{errors.lastVisit.message}</p>
            )}
          </div>

          {submitError && (
            <p className="md:col-span-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {submitError}
            </p>
          )}

          {submitSuccess && (
            <p className="md:col-span-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {submitSuccess}
            </p>
          )}

          <div className="md:col-span-2 flex justify-end gap-2">
            {onCancel && (
              <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Patient'}
            </Button>
          </div>
        </form>
      </Card>
    )
  },
)

AddPatientForm.displayName = 'AddPatientForm'
