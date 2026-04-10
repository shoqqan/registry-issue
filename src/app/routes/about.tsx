import { createFileRoute } from '@tanstack/react-router'

const About = () =>{
	return (
		<div>
			Welcome About
		</div>
	)
}

export const Route = createFileRoute('/about' as never)({
	component: About,
})