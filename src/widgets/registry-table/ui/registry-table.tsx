import { getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { columns, fallbackData } from '../lib/table'
import { useState } from 'react'
import type { Client } from '@/entities/client'

export const RegistryTable = () => {
	const [data] = useState<Client[]>([
		{
			"fullName": "Татаев Шокан Арсенұлы",
			"iin": "990101350111",
			"phoneNumber": "+77071234567",
			"cardType": "VISA_CLASSIC",
			"deliveryBranch": "Алматы, ул. Абая 1"
		},
		{
			"fullName": "Иванов Иван Иванович",
			"iin": "850515400222",
			"phoneNumber": "+77009876543",
			"cardType": "VISA_GOLD",
			"deliveryBranch": "Астана, пр. Мангилик Ел 5"
		},
		{
			"fullName": "Петрова Мария Сергеевна",
			"iin": "880320500333",
			"phoneNumber": "+77055551234",
			"cardType": "MASTERCARD_STANDARD",
			"deliveryBranch": "Шымкент, ул. Байтурсынова 10"
		}
	])
	const table = useReactTable({
		columns,
		data: data ?? fallbackData,
		getCoreRowModel: getCoreRowModel(),
	})
	return (
			<table>
				<thead>
					{table.getHeaderGroups().map((headerGroup) => (
						<tr key={headerGroup.id}>
							{headerGroup.headers.map((header) => (
								<th key={header.id}>{String(header.column.columnDef.header)}</th>
							))}
						</tr>
					))}
				</thead>
				<tbody>
					{table.getRowModel().rows.map((row) => (
						<tr key={row.id}>
							{row.getVisibleCells().map((cell) => (
								<td key={cell.id}>{String(cell.getValue())}</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
	)
}