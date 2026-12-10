import Link from "next/link";

export default function NotFound() {
    return (
        <main className='mx-auto max-w-xl p-6'>
            <h1 className='mb-2 text-2xl font-bold'>Halaman tidak ditemukan</h1>
            <Link href='/' className='text-blue-600'>
                ← Kembali
            </Link>
        </main>
    );
}
