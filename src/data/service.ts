export type ServiceStatus = 'active' | 'inactive' | 'maintenance'
export type PlanTier = 'free' | 'starter' | 'pro' | 'enterprise'

export interface ServicePlan {
  id: string
  name: string
  tier: PlanTier
  price: number
  currency: string
  billingCycle: 'monthly' | 'yearly'
  features: string[]
  recommended?: boolean
}

export interface ServiceReview {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

export interface Service {
  id: string
  name: string
  tagline: string
  description: string
  category: string
  status: ServiceStatus
  rating: number
  reviewCount: number
  logoUrl?: string
  coverUrl?: string
  tags: string[]
  plans: ServicePlan[]
  reviews: ServiceReview[]
  contactEmail: string
  websiteUrl: string
  supportUrl: string
}

export const mockService: Service = {
  id: 'svc-001',
  name: 'DataSync Pro',
  tagline: 'リアルタイムデータ同期をシンプルに',
  description:
    'DataSync Pro は、クラウド・オンプレミス・エッジを横断してデータをリアルタイムに同期するサービスです。低レイテンシ・高スループットのパイプラインを数分でセットアップし、ビジネスの意思決定を加速します。',
  category: 'データ統合',
  status: 'active',
  rating: 4.7,
  reviewCount: 238,
  tags: ['データ統合', 'リアルタイム', 'クラウド', 'API', 'ETL'],
  plans: [
    {
      id: 'plan-free',
      name: 'Free',
      tier: 'free',
      price: 0,
      currency: 'JPY',
      billingCycle: 'monthly',
      features: ['5 コネクション', '100K レコード/月', 'コミュニティサポート'],
    },
    {
      id: 'plan-starter',
      name: 'Starter',
      tier: 'starter',
      price: 2980,
      currency: 'JPY',
      billingCycle: 'monthly',
      features: ['25 コネクション', '1M レコード/月', 'メールサポート', 'カスタムスケジュール'],
    },
    {
      id: 'plan-pro',
      name: 'Pro',
      tier: 'pro',
      price: 9800,
      currency: 'JPY',
      billingCycle: 'monthly',
      features: ['無制限コネクション', '無制限レコード', '優先サポート', 'カスタム変換', 'SLA 99.9%'],
      recommended: true,
    },
    {
      id: 'plan-enterprise',
      name: 'Enterprise',
      tier: 'enterprise',
      price: 0,
      currency: 'JPY',
      billingCycle: 'monthly',
      features: ['カスタム要件', '専任サポート', 'SLA 99.99%', 'オンプレ対応', 'SAML SSO'],
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: '田中 健一',
      rating: 5,
      comment: '導入から1週間で本番稼働できました。ドキュメントも充実していて非常に使いやすい。',
      date: '2025-12-10',
    },
    {
      id: 'rev-2',
      author: '佐藤 美里',
      rating: 4,
      comment: 'パフォーマンスは申し分なし。UIがもう少し直感的だとさらに良いです。',
      date: '2025-11-28',
    },
    {
      id: 'rev-3',
      author: '山本 大輔',
      rating: 5,
      comment: 'Enterprise プランで利用中。専任サポートの対応が迅速で安心できます。',
      date: '2025-11-15',
    },
  ],
  contactEmail: 'support@datasync.example',
  websiteUrl: 'https://datasync.example',
  supportUrl: 'https://datasync.example/support',
}
