"use client";

import { useState } from "react";
import KartuCatatan from "./components/KartuCatatan";

export default function Home() {
    const [catatan, setCatatan] = useState(["Belajar Next.js", "Minum air"]);
    const [input, setInput] = useState("");

    function tambah() {
        if (!input) return;
        setCatatan([...catatan, input]);
        setInput("");
    }

    function hapus(index: number) {
        setCatatan(catatan.filter((_, i) => i !== index));
    }

    return (
        <main style={{ padding: 24 }}>
            <h1>Catatan</h1>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={tambah}>Tambah</button>

            {catatan.map((c, i) => (
                <KartuCatatan key={i} judul={c} onHapus={() => hapus(i)} />
            ))}
        </main>
    );
}
