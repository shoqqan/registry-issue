import { createFileRoute } from '@tanstack/react-router'

const Index = () =>{
	return (
		<div>
			Welcome Home
		</div>
	)
}


export const Route = createFileRoute('/')({
	component: Index,
})