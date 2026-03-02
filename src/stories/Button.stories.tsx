import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SearchIcon, ArrowRightIcon, TrashIcon } from 'lucide-react'
import { Button } from '@/components/Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'destructive', 'ghost', 'outline', 'link'],
      description: 'Visual style of the button',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the button',
    },
    loading: {
      control: 'boolean',
      description: 'Shows a spinner and disables the button',
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    onClick: fn(),
    children: 'ボタン',
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: '今すぐ始める',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'キャンセル',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: '詳細を見る',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: '削除する',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'もっと見る',
  },
}

export const Link: Story = {
  args: {
    variant: 'link',
    children: '利用規約を読む',
  },
}

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
    children: '小サイズ',
  },
}

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    children: '大サイズ',
  },
}

export const WithLeftIcon: Story = {
  args: {
    variant: 'primary',
    leftIcon: <SearchIcon />,
    children: '検索する',
  },
}

export const WithRightIcon: Story = {
  args: {
    variant: 'outline',
    rightIcon: <ArrowRightIcon />,
    children: '次へ進む',
  },
}

export const Loading: Story = {
  args: {
    variant: 'primary',
    loading: true,
    children: '送信中...',
  },
}

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: '無効ボタン',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive" leftIcon={<TrashIcon />}>Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}
