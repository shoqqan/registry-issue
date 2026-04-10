import type {Client} from '@/entities/client'

interface Registry {
	organizationCode: string
	organizationName: string
	salaryProjectCode: string
	items: Client[]
}
// {
// 	"organizationCode": "ORG001",
// 	"organizationName": "ТОО Тестовая Компания",
// 	"salaryProjectCode": "SAL001",
// 	"items": [
// 		{
// 			"fullName": "Татаев Шокан Арсенұлы",
// 			"iin": "990101350111",
// 			"phoneNumber": "+77071234567",
// 			"cardType": "VISA_CLASSIC",
// 			"deliveryBranch": "Алматы, ул. Абая 1"
// 		},
// 		{
// 			"fullName": "Иванов Иван Иванович",
// 			"iin": "850515400222",
// 			"phoneNumber": "+77009876543",
// 			"cardType": "VISA_GOLD",
// 			"deliveryBranch": "Астана, пр. Мангилик Ел 5"
// 		},
// 		{
// 			"fullName": "Петрова Мария Сергеевна",
// 			"iin": "880320500333",
// 			"phoneNumber": "+77055551234",
// 			"cardType": "MASTERCARD_STANDARD",
// 			"deliveryBranch": "Шымкент, ул. Байтурсынова 10"
// 		}
// 	]
// }