export default function Kontak() {
    async function kirim(formData: FormData) {
        "use server";
        const nama = formData.get("nama");
        console.log("Nama masuk:", nama);
    }

    return (
        <main style={{ padding: 24 }}>
            <h1>Kontak</h1>
            <form action={kirim}>
                <input type='nama' placeholder='Nama kamu' />
                <button type='submit'>Kirim</button>
            </form>
        </main>
    );
}
