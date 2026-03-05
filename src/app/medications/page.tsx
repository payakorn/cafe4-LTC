"use client";
import React, { useState } from 'react';
import "./Medications.css";

export default function MedicationsPage() {
    const [meds, setMeds] = useState([
        { id: 1, name: "Aspirin", dosage: "100mg", time: "08:00 AM", status: "taken", remaining: 15 },
        { id: 2, name: "Metformin", dosage: "500m", time: "01:00 PM", status: "pending", alert: true, remaining: 10 },
        { id: 3, name: "Lisinopril", dosage: "10mg", time: "08:00 PM", status: "upcoming", remaining: 30 },
    ]);

    const handleTakeMedication = (id: number) => {
        setMeds(prevMeds => prevMeds.map(med =>
            med.id === id && med.status !== 'taken'
                ? { ...med, status: 'taken', alert: false, remaining: Math.max(0, med.remaining - 1) }
                : med
        ));
    };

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
                            <p className="text-sm mt-sm" style={{ color: med.remaining <= 5 ? "var(--accent)" : "var(--text-muted)", fontWeight: 600 }}>
                                คงเหลือ: {med.remaining} เม็ด/โดส
                            </p>
                        </div>
                        <div className="med-action">
                            {med.status === "taken" && <div className="status-badge success">✓ ทานแล้ว</div>}
                            {med.status === "pending" && (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleTakeMedication(med.id)}
                                >
                                    ทานตอนนี้
                                </button>
                            )}
                            {med.status === "upcoming" && <div className="status-badge">ยังไม่ถึงเวลา</div>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
