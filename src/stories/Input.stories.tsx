import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchIcon, EyeIcon } from 'lucide-react'
import { Input } from '@/components/Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: 'text' },
    error: { control: 'text' },
    hint: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: 'テキストを入力',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'メールアドレス',
    placeholder: 'user@example.com',
    type: 'email',
  },
}

export const Required: Story = {
  args: {
    label: 'お名前',
    placeholder: '山田 太郎',
    required: true,
  },
}

export const WithHint: Story = {
  args: {
    label: 'パスワード',
    type: 'password',
    placeholder: '8文字以上',
    hint: '半角英数字・記号を組み合わせて8文字以上で入力してください',
  },
}

export const WithError: Story = {
  args: {
    label: 'メールアドレス',
    placeholder: 'user@example.com',
    type: 'email',
    value: 'invalid-email',
    error: '有効なメールアドレスを入力してください',
    required: true,
  },
}

export const WithLeftIcon: Story = {
  args: {
    label: '検索',
    placeholder: 'キーワードを入力...',
    leftAddon: <SearchIcon className="size-4" />,
  },
}

export const WithRightIcon: Story = {
  args: {
    label: 'パスワード',
    type: 'password',
    placeholder: 'パスワードを入力',
    rightAddon: <EyeIcon className="size-4" />,
  },
}

export const Disabled: Story = {
  args: {
    label: '登録メール',
    value: 'user@example.com',
    disabled: true,
  },
}

export const FormExample: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input label="お名前" placeholder="山田 太郎" required />
      <Input label="メールアドレス" type="email" placeholder="user@example.com" required />
      <Input label="電話番号（任意）" type="tel" placeholder="090-0000-0000" hint="ハイフン区切りで入力してください" />
    </div>
  ),
}
