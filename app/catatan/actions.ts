"use server";

import { sql } from "@/lib/db";
import { revalidatePath } from "next/cache";
import z from "zod";

const skema = z.object({
    isi: z.string().trim().min(1, "Catatan tidak boleh kosong").max(200, "Maksimal 200 karakter"),
});

export type State = { pesan: string };

export async function tambah(_prev: State, formData: FormData): Promise<State> {
    const hasil = skema.safeParse({ isi: formData.get("isi") });
    if (!hasil.success) {
        return { pesan: hasil.error.issues[0].message };
    }

    await sql`INSERT INTO catatan (isi) VALUES (${hasil.data.isi})`;
    revalidatePath("/catatan");
    return { pesan: "" };
}
