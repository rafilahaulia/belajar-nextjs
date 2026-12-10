import { revalidatePath } from "next/cache";
import { sql } from "./../../../../lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";

async function simpan(formData: FormData) {
    "use server";
    const id = Number(formData.get("id"));
    const isi = formData.get("isi") as string;
    if (!isi) return;
    await sql`UPDATE catatan SET isi = ${isi} WHERE id = ${id}`;
    revalidatePath("/catatan");
    redirect("/catatan");
}

async function FormEdit({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const rows = await sql`SELECT id, isi FROM catatan WHERE id = ${Number(id)}`;
    if (rows.length === 0) notFound();

    return (
        <form action={simpan} className='flex gap-2'>
            <input type='hidden' name='id' value={rows[0].id} />
            <input name='isi' defaultValue={rows[0].isi} className='flex-1 rounded border border-gray-300 px-3 py-2' />
            <button type='submit' className='rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600'>
                Simpan
            </button>
        </form>
    );
}

export default function Edit({ params }: { params: Promise<{ id: string }> }) {
    return (
        <main className='mx-auto max-w-xl p-6'>
            <Link href='/catatan '>← Kembali</Link>
            <h1 className='my-4 text-2xl font-bold'>Edit Catatan</h1>
            <Suspense fallback={<p>Memuat...</p>}>
                <FormEdit params={params} />
            </Suspense>
        </main>
    );
}
