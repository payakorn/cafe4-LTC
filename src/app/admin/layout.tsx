import "./AdminLayout.css";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <span className="icon">🏥</span>
                    <h2>LTC Admin</h2>
                </div>
                <nav className="admin-nav">
                    <a href="/admin" className="admin-nav-item active">
                        <span className="icon">📊</span>
                        <span>รายชื่อผู้ป่วย (Dashboard)</span>
                    </a>
                    <a href="/" className="admin-nav-item mt-auto" style={{ borderTop: "1px solid var(--surface-alt)" }}>
                        <span className="icon">🚪</span>
                        <span>กลับสู่หน้าผู้ป่วย</span>
                    </a>
                </nav>
            </aside>
            <main className="admin-main">
                {children}
            </main>
        </div>
    );
}
