export default function KartuCatatan({ judul, onHapus }: { judul: string; onHapus: () => void }) {
    return (
        <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 8 }}>
            {judul}
            <button onClick={onHapus} style={{ marginLeft: 12 }}>
                Hapus
            </button>
        </div>
    );
}
