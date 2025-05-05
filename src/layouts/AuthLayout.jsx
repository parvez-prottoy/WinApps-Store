import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <section className="mt-14">
      <Outlet />
    </section>
  );
}
