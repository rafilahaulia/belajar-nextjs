"use client";

import { useActionState } from "react";
import { tambah } from "./actions";

export default function FormTambah() {
    const [state, formAction, pending] = useActionState(tambah, { pesan: "" });

    return (
        <form action={formAction}>
            <div className='fle gap-2'>
                <input name='isi' placeholder='Tulis Catatan' className='flex-1 rounded border border-gray-300 px-3 py-2' />
                <button type='submit' disabled={pending} className='rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50'>
                    {pending ? "Menyimpan..." : "Simpan"}
                </button>
            </div>
            {state.pesan && <p className='mt-2 text-sm text-red-600'>{state.pesan}</p>}
        </form>
    );
}
