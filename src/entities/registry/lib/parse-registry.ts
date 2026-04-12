import type { Client } from '@/entities/client'
import type { Registry } from '../model/registry'

const FIRST_COL = 'Код / наименование организации'

function norm(s: unknown): string {
	return String(s ?? '')
		.trim()
		.toLowerCase()
}

function cellStr(row: Record<string, unknown>, key: string | undefined): string {
	if (!key) return ''
	const v = row[key]
	if (v == null) return ''
	return String(v).trim()
}

function isHeaderRow(row: Record<string, unknown>): boolean {
	return Object.values(row).some((v) => norm(v) === 'фамилия')
}

function isDataRow(row: Record<string, unknown>, indexColKey: string): boolean {
	const v = row[indexColKey]
	if (v == null || v === '') return false
	if (typeof v === 'number' && Number.isFinite(v)) return true
	const s = String(v).trim()
	if (s === '' || s === '#') return false
	return /^\d+$/.test(s)
}

const LABELS = {
	lastName: ['фамилия'],
	firstName: ['имя'],
	patronymic: ['отчество'],
	iin: ['иин'],
	phone: ['мобильный телефон', 'телефон'],
	card: ['тип карты'],
	branch: ['подразделение выдачи'],
} as const

const ROLE_ORDER = [
	'lastName',
	'firstName',
	'patronymic',
	'iin',
	'phone',
	'card',
	'branch',
] as const satisfies readonly (keyof typeof LABELS)[]

function matchRole(cell: unknown): (typeof ROLE_ORDER)[number] | null {
	const n = norm(cell)
	for (const role of ROLE_ORDER) {
		if (LABELS[role].some((l) => n === norm(l))) return role
	}
	return null
}

type ColumnKeys = {
	lastName?: string
	firstName?: string
	patronymic?: string
	iin?: string
	phone?: string
	card?: string
	branch?: string
}

function parseMetaRow0(row: Record<string, unknown>): {
	organizationName: string
	salaryProjectCode: string
} {
	for (const [key, value] of Object.entries(row)) {
		if (key === FIRST_COL) continue
		return {
			organizationName: key,
			salaryProjectCode: String(value ?? '').trim(),
		}
	}
	return { organizationName: '', salaryProjectCode: '' }
}

function buildColumnKeys(headerRow: Record<string, unknown>): ColumnKeys {
	const keys: ColumnKeys = {}
	for (const [key, cell] of Object.entries(headerRow)) {
		const role = matchRole(cell)
		if (!role) continue
		keys[role] = key
	}
	return keys
}

function rowToClient(row: Record<string, unknown>, k: ColumnKeys): Client | null {
	const last = cellStr(row, k.lastName)
	const first = cellStr(row, k.firstName)
	const patron = cellStr(row, k.patronymic)
	const fullName = [last, first, patron].filter(Boolean).join(' ').trim()
	const iin = cellStr(row, k.iin)
	if (!fullName && !iin) return null
	return {
		fullName: fullName || last || first || patron,
		iin,
		phoneNumber: cellStr(row, k.phone),
		cardType: cellStr(row, k.card),
		deliveryBranch: cellStr(row, k.branch),
	}
}

/**
 * Собирает {@link Registry} из массива объектов, как отдаёт `xlsx` `sheet_to_json`
 * для типового реестра с первой колонкой «Код / наименование организации».
 */
export function parseRegistryFromSheetJson(rows: Record<string, unknown>[]): Registry {
	const empty: Registry = {
		organizationCode: '',
		organizationName: '',
		salaryProjectCode: '',
		items: [],
	}
	if (!rows.length) return empty

	const { organizationName, salaryProjectCode } = parseMetaRow0(rows[0])

	const headerIdx = rows.findIndex(isHeaderRow)
	if (headerIdx === -1) {
		return {
			...empty,
			organizationName,
			salaryProjectCode,
		}
	}

	const headerRow = rows[headerIdx]
	const colKeys = buildColumnKeys(headerRow)
	const indexColKey = FIRST_COL in headerRow ? FIRST_COL : Object.keys(headerRow)[0] ?? FIRST_COL

	const items: Client[] = []
	for (let i = headerIdx + 1; i < rows.length; i++) {
		const row = rows[i]
		if (!isDataRow(row, indexColKey)) continue
		const client = rowToClient(row, colKeys)
		if (client) items.push(client)
	}

	return {
		organizationCode: '',
		organizationName,
		salaryProjectCode,
		items,
	}
}
