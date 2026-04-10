import type { ColumnDef } from '@tanstack/react-table'
import type { Client } from '@/entities/client'

export const columns: ColumnDef<Client>[] = [
	{
		header: 'ФИО',
		accessorKey: 'fullName',
	},
	{
		header: 'ИИН',
		accessorKey: 'iin',
	},
	{
		header: 'Телефон',
		accessorKey: 'phoneNumber',
	},
	{
		header: 'Тип карты',
		accessorKey: 'cardType',
	},
	{
		header: 'Отделение',
		accessorKey: 'deliveryBranch',
	},
]

export const fallbackData: Client[] = []
