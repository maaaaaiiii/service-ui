import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@/components/Badge'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error', 'info', 'secondary'],
      description: 'Semantic status of the badge',
    },
  },
  args: {
    children: 'バッジ',
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = { args: { status: 'default' } }
export const Success: Story = { args: { status: 'success', children: '稼働中' } }
export const Warning: Story = { args: { status: 'warning', children: 'メンテナンス' } }
export const Error: Story = { args: { status: 'error', children: '停止中' } }
export const Info: Story = { args: { status: 'info', children: '情報' } }
export const Secondary: Story = { args: { status: 'secondary', children: 'クラウド' } }

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge status="default">Default</Badge>
      <Badge status="success">稼働中</Badge>
      <Badge status="warning">メンテナンス</Badge>
      <Badge status="error">停止中</Badge>
      <Badge status="info">お知らせ</Badge>
      <Badge status="secondary">タグ</Badge>
    </div>
  ),
}

export const ServiceStatusBadges: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Badge status="success">稼働中</Badge>
        <span className="text-sm text-muted-foreground">サービスが正常に動作しています</span>
      </div>
      <div className="flex items-center gap-2">
        <Badge status="warning">メンテナンス中</Badge>
        <span className="text-sm text-muted-foreground">本日 2:00-4:00 にメンテナンスを予定</span>
      </div>
      <div className="flex items-center gap-2">
        <Badge status="error">停止中</Badge>
        <span className="text-sm text-muted-foreground">障害対応中です</span>
      </div>
    </div>
  ),
}
