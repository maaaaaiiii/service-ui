import { z } from 'zod'
import { FormRoot, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/Form'
import { Input as ShadInput } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/Button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/Card'
import { useFormContext } from 'react-hook-form'

const contactSchema = z.object({
  name: z.string().min(1, 'お名前を入力してください'),
  email: z.string().email('有効なメールアドレスを入力してください'),
  company: z.string().optional(),
  plan: z.string().min(1, 'プランを選択してください'),
  message: z.string().min(10, '10文字以上でメッセージを入力してください').max(1000),
})

type ContactFormValues = z.infer<typeof contactSchema>

function ContactFormFields() {
  const { control, formState } = useFormContext<ContactFormValues>()

  return (
    <>
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                お名前 <span className="text-destructive" aria-hidden="true">*</span>
              </FormLabel>
              <FormControl>
                <ShadInput
                  {...field}
                  placeholder="山田 太郎"
                  autoComplete="name"
                  aria-required="true"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                メールアドレス <span className="text-destructive" aria-hidden="true">*</span>
              </FormLabel>
              <FormControl>
                <ShadInput
                  {...field}
                  type="email"
                  placeholder="taro@example.com"
                  autoComplete="email"
                  aria-required="true"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="company"
        render={({ field }) => (
          <FormItem>
            <FormLabel>会社名（任意）</FormLabel>
            <FormControl>
              <ShadInput {...field} placeholder="株式会社サンプル" autoComplete="organization" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="plan"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              ご興味のあるプラン <span className="text-destructive" aria-hidden="true">*</span>
            </FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger aria-required="true" aria-label="プランを選択してください">
                  <SelectValue placeholder="プランを選択してください" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="starter">Starter</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="message"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              メッセージ <span className="text-destructive" aria-hidden="true">*</span>
            </FormLabel>
            <FormControl>
              <Textarea
                {...field}
                placeholder="ご質問・ご要望をご記入ください（10文字以上）"
                rows={5}
                className="resize-y"
                aria-required="true"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        className="w-full sm:w-auto"
        loading={formState.isSubmitting}
        aria-label="お問い合わせフォームを送信"
      >
        送信する
      </Button>
    </>
  )
}

export function ContactForm() {
  function handleSubmit(values: ContactFormValues) {
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.info('Form submitted:', values)
        resolve()
      }, 1200)
    })
  }

  return (
    <section aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="mb-[var(--space-4)] text-[var(--text-xl)] font-semibold">
        お問い合わせ
      </h2>
      <Card className="p-[var(--space-6)]">
        <FormRoot<ContactFormValues>
          schema={contactSchema}
          defaultValues={{ name: '', email: '', company: '', plan: '', message: '' }}
          onSubmit={handleSubmit}
        >
          <ContactFormFields />
        </FormRoot>
      </Card>
    </section>
  )
}
