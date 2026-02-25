import { NavLink, Outlet } from "react-router-dom";

export function AppLayout() {
    return (
        <div style={{ minHeight: "100vh" }}>
            <header style={{ padding: 16, borderBottom: "1px solid #e5e5e5" }}>
                <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <strong>React-Vite-Playground</strong>
                    <NavLink to="/" style={{ textDecoration: "none" }}>
                        Home
                    </NavLink>
                </nav>
            </header>

            <main style={{ padding: 20 }}>
                <Outlet />
            </main>

            <footer style={{ padding: 16, borderTop: "1px solid #e5e5e5" }}>
                <small>© {new Date().getFullYear()} Playgournd </small>
            </footer>
        </div>
    );
}