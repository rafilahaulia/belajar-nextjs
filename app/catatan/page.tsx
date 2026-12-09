import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { sql } from "./../../lib/db";

async function tambah(formData: FormData) {
    "use server";
    const isi = formData.get("isi") as string;
    if (!isi) return;

    await sql`INSERT INTO CATATAN (isi) VALUES (${isi})`;
    revalidatePath("/catatan");
}

async function hapus(formData: FormData) {
    "use server";
    const id = Number(formData.get("id"));
    await sql`DELETE FROM catatan WHERE id = ${id}`;
    revalidatePath("/catatan");
}

async function DaftarCatatan() {
    const rows = await sql`SELECT id, isi FROM catatan ORDER BY id DESC`;
    return (
        <>
            {rows.map((r) => (
                <form key={r.id} action={hapus} style={{ marginBottom: 8 }}>
                    {r.isi}
                    <input type='hidden' name='id' value={r.id} />
                    <button type='submit' style={{ marginLeft: 12 }}>
                        Hapus
                    </button>
                </form>
            ))}
        </>
    );
}

export default function Catatat() {
    return (
        <main style={{ padding: 24 }}>
            <h1>Catatan</h1>
            <form action={tambah}>
                <input name='isi' placeholder='Tulis catatan' />
                <button type='submit'>Simpan</button>
            </form>
            <Suspense fallback={<p>Memuar....</p>}>
                <DaftarCatatan />
            </Suspense>
        </main>
    );
}
