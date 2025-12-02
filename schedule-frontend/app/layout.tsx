// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko">
        <body className="h-screen flex">
        {/* 좌측 사이드바 */}
        <aside className="w-64 border-r p-4">
            {/* 메뉴들 */}
        </aside>

        {/* 우측 메인영역 */}
        <main className="flex-1 p-6">
            {children}
        </main>
        </body>
        </html>
    );
}
