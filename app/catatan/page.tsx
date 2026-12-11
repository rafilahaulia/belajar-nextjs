import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { sql } from "./../../lib/db";
import Link from "next/link";
import FormTambah from "./FormTambah";

export const metadata = {
    title: "Catatan",
    description: "Aplikasi catatan sederhana dengan Next.js dan Neon",
};

// async function tambah(formData: FormData) {
//     "use server";
//     const isi = formData.get("isi") as string;
//     if (!isi) return;

//     await sql`INSERT INTO CATATAN (isi) VALUES (${isi})`;
//     revalidatePath("/catatan");
// }

async function hapus(formData: FormData) {
    "use server";
    const id = Number(formData.get("id"));
    await sql`DELETE FROM catatan WHERE id = ${id}`;
    revalidatePath("/catatan");
}

async function DaftarCatatan() {
    const rows = await sql`SELECT id, isi FROM catatan ORDER BY id DESC`;
    return (
        <ul className='mt-6 space-y-2'>
            {rows.map((r) => (
                <li key={r.id}>
                    <form action={hapus} className='flex items-center justify-between rounded-lg border border-gray-300 p-3'>
                        {r.isi}
                        <input type='hidden' name='id' value={r.id} />
                        <button type='submit' className='rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600'>
                            Hapus
                        </button>
                        <Link href={`/catatan/${r.id}/edit`} className='mr-2 text-sm text-blue-600'>
                            Edit
                        </Link>
                    </form>
                </li>
            ))}
        </ul>
    );
}

export default function Catatat() {
    return (
        <main className='mx-auto max-w-xl p-6'>
            <h1 className='mb-4 text-2xl font-bold'>Catatan</h1>
            <FormTambah />
            {/* <form action={tambah} className='flex gap-2'>
                <input name='isi' placeholder='Tulis catatan' className='flex-1 rounded border border-gray-300 px-3 py-2' />
                <button type='submit' className='rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600'>
                    Simpan
                </button>
            </form> */}
            <Suspense fallback={<p>Memuat....</p>}>
                <DaftarCatatan />
            </Suspense>
        </main>
    );
}
