import type { Meta, StoryObj } from '@storybook/react-vite'
import { z } from 'zod'
import {
  FormRoot,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
  useFormContext,
} from '@/components/Form'
import { Input as ShadInput } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/Button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { SubmitHandler } from 'react-hook-form'

const meta: Meta = {
  title: 'Components/Form',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className="w-[480px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj

// ── Login Form ─────────────────────────────────────────────────────────────

const loginSchema = z.object({
  email: z.string().email('有効なメールアドレスを入力してください'),
  password: z.string().min(8, '8文字以上のパスワードを入力してください'),
})

type LoginValues = z.infer<typeof loginSchema>

function LoginFields() {
  const { control } = useFormContext<LoginValues>()
  return (
    <>
      <FormField
        control={control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              メールアドレス{' '}
              <span className="text-destructive" aria-hidden="true">*</span>
            </FormLabel>
            <FormControl>
              <ShadInput
                {...field}
                type="email"
                placeholder="user@example.com"
                autoComplete="email"
                aria-required="true"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              パスワード{' '}
              <span className="text-destructive" aria-hidden="true">*</span>
            </FormLabel>
            <FormControl>
              <ShadInput
                {...field}
                type="password"
                placeholder="8文字以上"
                autoComplete="current-password"
                aria-required="true"
              />
            </FormControl>
            <FormDescription>半角英数字・記号を使用してください</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <Button type="submit" variant="primary" className="w-full">
        ログイン
      </Button>
    </>
  )
}

const loginSubmit: SubmitHandler<LoginValues> = (v) => console.info('login:', v)

export const LoginForm: Story = {
  render: () => (
    <FormRoot
      schema={loginSchema}
      defaultValues={{ email: '', password: '' }}
      onSubmit={loginSubmit}
      className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-md)]"
    >
      <h2 className="text-xl font-semibold mb-2">ログイン</h2>
      <LoginFields />
    </FormRoot>
  ),
}

// ── Contact Form ────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name: z.string().min(1, 'お名前を入力してください'),
  email: z.string().email('有効なメールアドレスを入力してください'),
  plan: z.string().min(1, 'プランを選択してください'),
  message: z.string().min(10, '10文字以上のメッセージを入力してください').max(1000),
})

type ContactValues = z.infer<typeof contactSchema>

function ContactFields() {
  const { control } = useFormContext<ContactValues>()
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                お名前 <span className="text-destructive" aria-hidden="true">*</span>
              </FormLabel>
              <FormControl>
                <ShadInput {...field} placeholder="山田 太郎" aria-required="true" />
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
                メール <span className="text-destructive" aria-hidden="true">*</span>
              </FormLabel>
              <FormControl>
                <ShadInput {...field} type="email" placeholder="user@example.com" aria-required="true" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={control}
        name="plan"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              プラン <span className="text-destructive" aria-hidden="true">*</span>
            </FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger aria-required="true">
                  <SelectValue placeholder="選択してください" />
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
                placeholder="ご質問・ご要望を入力（10文字以上）"
                rows={4}
                aria-required="true"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <Button type="submit" variant="primary">
        送信する
      </Button>
    </>
  )
}

const contactDefaultValues: ContactValues = { name: '', email: '', plan: '', message: '' }
const contactSubmit: SubmitHandler<ContactValues> = (v) => console.info('contact:', v)

export const ContactForm: Story = {
  render: () => (
    <FormRoot
      schema={contactSchema}
      defaultValues={contactDefaultValues}
      onSubmit={contactSubmit}
    >
      <h2 className="text-xl font-semibold">お問い合わせ</h2>
      <ContactFields />
    </FormRoot>
  ),
}
