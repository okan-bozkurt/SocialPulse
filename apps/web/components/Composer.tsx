"use client";

import { useState } from "react";

const platforms = [
    { id: "twitter", name: "X (Twitter)", icon: "𝕏", color: "#000000" },
    { id: "instagram", name: "Instagram", icon: "📷", color: "#E4405F" },
    { id: "linkedin", name: "LinkedIn", icon: "in", color: "#0A66C2" },
    { id: "facebook", name: "Facebook", icon: "f", color: "#1877F2" },
    { id: "tiktok", name: "TikTok", icon: "♪", color: "#000000" },
];

export default function Composer() {
    const [content, setContent] = useState("");
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
        "twitter",
    ]);
    const [isPosting, setIsPosting] = useState(false);

    const togglePlatform = (id: string) => {
        setSelectedPlatforms((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        );
    };

    const handlePost = async () => {
        if (!content.trim() || selectedPlatforms.length === 0) return;
        setIsPosting(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsPosting(false);
        setContent("");
        alert("Posted successfully!");
    };

    const charCount = content.length;
    const maxChars = 280;

    const cardStyle: React.CSSProperties = {
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        padding: "24px",
    };

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
            }}
        >
            {/* Editor Panel */}
            <div style={cardStyle}>
                <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>
                    Create Post
                </h2>

                {/* Platform Selector */}
                <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}
                >
                    {platforms.map((platform) => (
                        <button
                            key={platform.id}
                            onClick={() => togglePlatform(platform.id)}
                            style={{
                                padding: "8px 16px",
                                borderRadius: "12px",
                                fontSize: "14px",
                                fontWeight: 500,
                                border: "none",
                                cursor: "pointer",
                                transition: "all 0.2s",
                                background: selectedPlatforms.includes(platform.id)
                                    ? "#2563eb"
                                    : "rgba(255, 255, 255, 0.05)",
                                color: selectedPlatforms.includes(platform.id)
                                    ? "#ffffff"
                                    : "#9ca3af",
                            }}
                        >
                            <span style={{ marginRight: "8px" }}>{platform.icon}</span>
                            {platform.name}
                        </button>
                    ))}
                </div>

                {/* Text Area */}
                <div style={{ position: "relative" }}>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="What's on your mind?"
                        style={{
                            width: "100%",
                            height: "192px",
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: "12px",
                            padding: "16px",
                            color: "#ffffff",
                            resize: "none",
                            outline: "none",
                            fontSize: "14px",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            bottom: "12px",
                            right: "12px",
                            fontSize: "14px",
                            color: charCount > maxChars ? "#f87171" : "#6b7280",
                        }}
                    >
                        {charCount}/{maxChars}
                    </div>
                </div>

                {/* Media Upload */}
                <div
                    style={{
                        marginTop: "16px",
                        border: "2px dashed rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        padding: "24px",
                        textAlign: "center",
                        cursor: "pointer",
                    }}
                >
                    <p style={{ color: "#9ca3af" }}>
                        📎 Drag & drop media or{" "}
                        <span style={{ color: "#2563eb" }}>browse</span>
                    </p>
                    <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px" }}>
                        Supports images and videos
                    </p>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                    <button
                        onClick={handlePost}
                        disabled={isPosting || !content.trim()}
                        style={{
                            flex: 1,
                            background: "linear-gradient(to right, #2563eb, #8b5cf6)",
                            color: "#ffffff",
                            fontWeight: 600,
                            padding: "12px 24px",
                            borderRadius: "12px",
                            border: "none",
                            cursor: isPosting || !content.trim() ? "not-allowed" : "pointer",
                            opacity: isPosting || !content.trim() ? 0.5 : 1,
                        }}
                    >
                        {isPosting ? "Posting..." : "🚀 Post Now"}
                    </button>
                    <button
                        style={{
                            padding: "12px 24px",
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: "12px",
                            color: "#d1d5db",
                            cursor: "pointer",
                        }}
                    >
                        📅 Schedule
                    </button>
                </div>
            </div>

            {/* Preview Panel */}
            <div style={cardStyle}>
                <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>
                    Preview
                </h2>

                {selectedPlatforms.length === 0 ? (
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "256px",
                            color: "#6b7280",
                        }}
                    >
                        Select a platform to preview
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        {selectedPlatforms.map((platformId) => {
                            const platform = platforms.find((p) => p.id === platformId);
                            return (
                                <div
                                    key={platformId}
                                    style={{
                                        background: "rgba(255, 255, 255, 0.05)",
                                        borderRadius: "12px",
                                        padding: "16px",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            marginBottom: "12px",
                                        }}
                                    >
                                        <span style={{ fontSize: "18px" }}>{platform?.icon}</span>
                                        <span
                                            style={{ fontSize: "14px", fontWeight: 500, color: "#d1d5db" }}
                                        >
                                            {platform?.name}
                                        </span>
                                    </div>
                                    <p
                                        style={{
                                            fontSize: "14px",
                                            color: "#e5e7eb",
                                            whiteSpace: "pre-wrap",
                                        }}
                                    >
                                        {content || "Your post will appear here..."}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
