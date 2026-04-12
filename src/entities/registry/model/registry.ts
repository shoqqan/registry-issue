import type { Client } from '@/entities/client'

export interface Registry {
	organizationCode: string
	organizationName: string
	salaryProjectCode: string
	items: Client[]
}