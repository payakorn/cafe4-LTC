import "./PatientDetail.css";
import Link from 'next/link';
import { use } from 'react';

export default function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    // In a real app, fetch patient data based on unwrappedParams.id
    const patient = {
        id: unwrappedParams.id,
        name: "สมศรี ใจดี",
        age: 75,
        status: "warning",
        vitals: {
            heartRate: "88 bpm",
            oxygen: "96%",
            bloodPressure: "130/85"
        },
        alerts: [
            "Heart rate irregular at 02:00 AM",
            "Missed afternoon walk yesterday"
        ]
    };

    return (
        <div className="admin-page">
            <Link href="/admin" className="btn btn-secondary mb-lg">
                &larr; กลับหน้ารายชื่อ
            </Link>

            <header className="admin-header flex justify-between items-center flex-wrap gap-md">
                <div>
                    <div className="flex items-center gap-sm">
                        <h1>{patient.name}</h1>
                        <div className={`status-indicator bg-${patient.status}`}></div>
                    </div>
                    <p className="text-muted text-lg">อายุ {patient.age} ปี • ID: {patient.id}</p>
                </div>
                <div className="flex gap-sm">
                    <Link href={`/admin/patient/${patient.id}/medications`} className="btn btn-primary">
                        + จัดการยา
                    </Link>
                    <Link href={`/admin/patient/${patient.id}/appointments`} className="btn btn-primary">
                        + นัดหมาย
                    </Link>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-lg mt-xl">
                <section className="card">
                    <h2>สัญญาณชีพ (Vitals)</h2>
                    <div className="vitals-list mt-md">
                        <div className="vital-item">
                            <span className="text-muted">อัตราเต้นหัวใจ:</span>
                            <span className="font-bold">{patient.vitals.heartRate}</span>
                        </div>
                        <div className="vital-item">
                            <span className="text-muted">ออกซิเจน:</span>
                            <span className="font-bold">{patient.vitals.oxygen}</span>
                        </div>
                        <div className="vital-item">
                            <span className="text-muted">ความดันโลหิต:</span>
                            <span className="font-bold">{patient.vitals.bloodPressure}</span>
                        </div>
                    </div>
                </section>

                <section className="card bg-accent-light border-accent">
                    <h2>การแจ้งเตือน (Recent Alerts)</h2>
                    <ul className="alert-list mt-md">
                        {patient.alerts.map((alert, i) => (
                            <li key={i} className="text-accent mb-sm flex gap-sm items-center">
                                <span className="icon">⚠️</span> {alert}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
}
