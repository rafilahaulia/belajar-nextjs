import Link from "next/link";
import "./globals.css";

export const metadata = {
    title: "Belajar Next.js",
    template: "%s | Belajar Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang='id'>
            <body>
                <nav
                    style={{
                        display: "flex",
                        gap: 16,
                        padding: 24,
                        borderBottom: "1px solid #ccc",
                    }}>
                    <Link href='/'>Beranda</Link>
                    <Link href='/catatan'>Catatan</Link>
                    <Link href='/postingan'>Postingan</Link>
                    <Link href='/kontak'>Kontak</Link>
                </nav>
                {children}
            </body>
        </html>
    );
}
