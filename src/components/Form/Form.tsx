import { useId } from 'react'
import {
  useForm,
  type UseFormProps,
  type FieldValues,
  type SubmitHandler,
  FormProvider,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { cn } from '@/lib/utils'

export interface FormRootProps<T extends FieldValues>
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: z.ZodType<T, any, any>
  defaultValues?: UseFormProps<T>['defaultValues']
  onSubmit: SubmitHandler<T>
  children: React.ReactNode
}

/**
 * FormRoot — wraps react-hook-form + zod validation.
 * Children access form context via useFormContext.
 */
export function FormRoot<T extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  children,
  className,
  ...props
}: FormRootProps<T>) {
  const formId = useId()
  const methods = useForm<T>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues,
  })

  return (
    <FormProvider {...methods}>
      <form
        id={formId}
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
        className={cn('flex flex-col gap-[var(--space-4)]', className)}
        {...props}
      >
        {children}
      </form>
    </FormProvider>
  )
}

export { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription }
export { useFormContext } from 'react-hook-form'
