// 조항의 표는 구분, 처리 항목, 이용 목적 순서로 작성합니다.
export type CollectionRow = [category: string, fields: string, purpose: string]

export type PolicyField = 'retention' | 'transfers' | 'safeguards' | 'disclosures'

export type PolicySection = {
  id: string
  title: string
  paragraphs: string[]
  rows?: CollectionRow[]
  field?: PolicyField
  link?: boolean
  contact?: boolean
}

export type PrivacyPolicy = {
  name: string
  path: string
  deletePath: string
  intro: string
  effectiveDate: string
  contactName?: string
  previousPolicy?: { date: string; url: string }
  details: Record<PolicyField, string>
  sections: PolicySection[]
  deletionSteps: string[]
  deletionSummary: string
}
