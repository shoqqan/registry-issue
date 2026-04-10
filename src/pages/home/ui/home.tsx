
import styles from './home.module.css'
import { RegistryTable } from '@/widgets/registry-table'
export const Home = () => {
	return (
		<div className={styles.home}>
			<RegistryTable />
		</div>
	)
}


