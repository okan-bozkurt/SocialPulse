"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { href: "/", label: "Dashboard", icon: "📊" },
    { href: "/compose", label: "Compose", icon: "✍️" },
    { href: "/schedule", label: "Schedule", icon: "📅" },
    { href: "/history", label: "History", icon: "📜" },
    { href: "/accounts", label: "Accounts", icon: "🔗" },
    { href: "/settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside
            style={{
                position: "fixed",
                left: 0,
                top: 0,
                height: "100vh",
                width: "256px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(12px)",
                borderRight: "1px solid rgba(255, 255, 255, 0.1)",
            }}
        >
            {/* Logo */}
            <div style={{ marginBottom: "40px" }}>
                <h1
                    style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        background: "linear-gradient(to right, #2563eb, #8b5cf6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    SocialPulse
                </h1>
                <p style={{ fontSize: "14px", color: "#9ca3af", marginTop: "4px" }}>
                    Social Media Manager
                </p>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1 }}>
                <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                        padding: "12px 16px",
                                        borderRadius: "12px",
                                        transition: "all 0.2s",
                                        background: isActive
                                            ? "rgba(37, 99, 235, 0.2)"
                                            : "transparent",
                                        color: isActive ? "#ffffff" : "#9ca3af",
                                        boxShadow: isActive
                                            ? "0 0 20px rgba(37, 99, 235, 0.3)"
                                            : "none",
                                    }}
                                >
                                    <span style={{ fontSize: "20px" }}>{item.icon}</span>
                                    <span style={{ fontWeight: 500 }}>{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* User Card */}
            <div
                style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    borderRadius: "12px",
                    padding: "16px",
                    marginTop: "auto",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                        style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            background: "linear-gradient(to bottom right, #2563eb, #8b5cf6)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                        }}
                    >
                        👤
                    </div>
                    <div>
                        <p style={{ fontWeight: 500, fontSize: "14px" }}>User</p>
                        <p style={{ fontSize: "12px", color: "#9ca3af" }}>Free Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
