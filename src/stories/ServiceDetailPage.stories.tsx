import type { Meta, StoryObj } from '@storybook/react-vite'
import { ServiceDetailPage } from '@/pages/ServiceDetail'

const meta: Meta<typeof ServiceDetailPage> = {
  title: 'Pages/ServiceDetailPage',
  component: ServiceDetailPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof ServiceDetailPage>

export const Default: Story = {}
