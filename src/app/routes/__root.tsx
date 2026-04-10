import styles from './layout.module.css'
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => {
  return (
    <div className={styles.root}>
			<Outlet/>
    </div>
  );
};

export const Route = createRootRoute({ component: RootLayout });
