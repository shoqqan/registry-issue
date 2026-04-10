import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => {
  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
			<Outlet/>
    </>
  );
};

export const Route = createRootRoute({ component: RootLayout });
