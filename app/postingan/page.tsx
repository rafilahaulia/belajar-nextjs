import Link from "next/link";
import { Suspense } from "react";

type Post = { id: number; title: string };

async function DaftarPostingan() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    const posts: Post[] = await res.json();

    return (
        <>
            {posts.map((p) => (
                <div key={p.id} style={{ marginBottom: 8 }}>
                    <Link href={`/postingan/${p.id}`}>{p.title}</Link>
                </div>
            ))}
        </>
    );
}

export default function Postingan() {
    return (
        <main style={{ padding: 24 }}>
            <h1>Postingan</h1>
            <Suspense fallback={<p>Memuat...</p>}>
                <DaftarPostingan />
            </Suspense>
        </main>
    );
}
