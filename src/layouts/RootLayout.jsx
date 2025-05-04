import { Outlet } from "react-router";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export default function RootLayout() {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-428px)] container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
