import Link from "next/link";
import { Suspense } from "react";

async function IsiPostingan({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post = await res.json();

    return (
        <>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </>
    );
}

export default function Detail({ params }: { params: Promise<{ id: string }> }) {
    return (
        <main style={{ padding: 24 }}>
            <Link href='/postingan'>← Kembali</Link>
            <Suspense fallback={<p>Memuat...</p>}>
                <IsiPostingan params={params} />
            </Suspense>
        </main>
    );
}
