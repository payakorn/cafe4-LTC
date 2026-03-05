import "./Medications.css";

export default function MedicationsPage() {
    const meds = [
        { id: 1, name: "Aspirin", dosage: "100mg", time: "08:00 AM", status: "taken" },
        { id: 2, name: "Metformin", dosage: "500m", time: "01:00 PM", status: "pending", alert: true },
        { id: 3, name: "Lisinopril", dosage: "10mg", time: "08:00 PM", status: "upcoming" },
    ];

    return (
        <div className="container dashboard-container">
            <header className="mb-xl">
                <h1>จัดการยา</h1>
                <p className="text-muted text-lg">ติดตามและบันทึกการทานยาของคุณ</p>
            </header>

            <div className="flex-col gap-md">
                {meds.map((med) => (
                    <div key={med.id} className={`card med-card ${med.status} ${med.alert ? "alert" : ""}`}>
                        <div className="med-time">
                            <strong>{med.time}</strong>
                        </div>
                        <div className="med-details flex-1">
                            <h2>{med.name}</h2>
                            <p className="text-muted text-lg">{med.dosage}</p>
                        </div>
                        <div className="med-action">
                            {med.status === "taken" && <div className="status-badge success">✓ ทานแล้ว</div>}
                            {med.status === "pending" && <button className="btn btn-primary">ทานตอนนี้</button>}
                            {med.status === "upcoming" && <div className="status-badge">ยังไม่ถึงเวลา</div>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
