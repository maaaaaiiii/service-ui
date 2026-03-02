import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/Card'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    interactive: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  args: {
    title: 'DataSync Pro',
    description: 'リアルタイムデータ同期をシンプルに実現するサービスです。',
  },
}

export const WithContent: Story = {
  args: {
    title: '利用状況',
    description: '今月の利用状況',
    children: (
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">API 呼び出し回数</span>
          <span className="font-medium">4,231 / 10,000</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div className="h-full w-[42%] rounded-full bg-[var(--brand)]" />
        </div>
        <p className="text-xs text-muted-foreground">42% 使用中</p>
      </div>
    ),
  },
}

export const WithFooter: Story = {
  args: {
    title: 'Pro プラン',
    description: '月額 ¥9,800',
    children: (
      <ul className="flex flex-col gap-1 text-sm">
        <li>✓ 無制限コネクション</li>
        <li>✓ 優先サポート</li>
        <li>✓ SLA 99.9%</li>
      </ul>
    ),
    footer: (
      <Button variant="primary" size="sm" className="w-full">
        このプランを選択
      </Button>
    ),
  },
}

export const Interactive: Story = {
  args: {
    title: 'クリックできるカード',
    description: 'hover/focusで影が変わります',
    interactive: true,
    onClick: fn(),
    children: <p className="text-sm text-muted-foreground">このカード全体がボタンとして機能します。</p>,
  },
}

export const ServiceCard: Story = {
  render: () => (
    <Card className="p-0 overflow-hidden">
      <div className="h-32 bg-gradient-to-r from-[var(--brand-light)] to-[oklch(0.9_0.08_280)]" />
      <div className="p-5">
        <CardHeader className="p-0 mb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">DataSync Pro</CardTitle>
            <Badge status="success">稼働中</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">リアルタイムデータ同期をシンプルに</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex flex-wrap gap-1">
            <Badge status="secondary">データ統合</Badge>
            <Badge status="secondary">クラウド</Badge>
            <Badge status="secondary">API</Badge>
          </div>
        </CardContent>
        <CardFooter className="p-0 mt-4 justify-between">
          <span className="text-sm text-muted-foreground">★ 4.7 (238 件)</span>
          <Button variant="outline" size="sm">詳細を見る</Button>
        </CardFooter>
      </div>
    </Card>
  ),
}

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-[480px]">
      {['Free', 'Starter', 'Pro', 'Enterprise'].map((plan) => (
        <Card key={plan} interactive title={plan} description="月額プラン" className="cursor-pointer">
          <p className="text-sm text-muted-foreground">プランの説明が入ります</p>
        </Card>
      ))}
    </div>
  ),
}
