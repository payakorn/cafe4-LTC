import "./AdminDashboard.css";
import Link from 'next/link';

export default function AdminDashboardPage() {
    const patients = [
        { id: "1", name: "สมศรี ใจดี", age: 75, status: "warning", alert: "Heart rate irregular", nextMeds: "13:00" },
        { id: "2", name: "วิชัย สมมติ", age: 82, status: "critical", alert: "Missed morning meds", nextMeds: "12:00" },
        { id: "3", name: "มาลี ศรีเมือง", age: 68, status: "stable", alert: "None", nextMeds: "18:00" },
    ];

    return (
        <div className="admin-page">
            <header className="admin-header">
                <h1>รายชื่อผู้ป่วย (Dashboard)</h1>
                <p className="text-muted">ภาพรวมสถานะผู้ป่วยทั้งหมดในความดูแล</p>
            </header>

            <div className="admin-stats-grid">
                <div className="card stat-card bg-primary-light border-primary">
                    <h3>จำนวนผู้ป่วยทั้งหมด</h3>
                    <p className="stat-val">24</p>
                </div>
                <div className="card stat-card bg-accent-light border-accent">
                    <h3>ต้องให้ความสนใจ</h3>
                    <p className="stat-val text-accent">3</p>
                </div>
                <div className="card stat-card" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                    <h3>วิกฤติ</h3>
                    <p className="stat-val text-danger">1</p>
                </div>
            </div>

            <section className="patient-list mt-xl">
                <h2>ผู้ป่วยที่ต้องการการดูแล (Attention Needed)</h2>
                <div className="patient-cards mt-md">
                    {patients.filter(p => p.status !== 'stable').map(patient => (
                        <Link href={`/admin/patient/${patient.id}`} key={patient.id} className={`card patient-card status-${patient.status}`}>
                            <div className="patient-card-header">
                                <div>
                                    <h3>{patient.name}</h3>
                                    <p className="text-muted text-sm">อายุ {patient.age} ปี</p>
                                </div>
                                <div className={`status-indicator bg-${patient.status}`}></div>
                            </div>
                            <div className="patient-card-body mt-md">
                                <p><strong>🚨 Alert:</strong> <span className={patient.status === 'critical' ? 'text-danger' : 'text-accent'}>{patient.alert}</span></p>
                                <p className="mt-sm"><strong>💊 ยามื้อถัดไป:</strong> {patient.nextMeds}</p>
                            </div>
                            <div className="patient-card-footer mt-md">
                                <button className="btn btn-secondary w-full">ดูข้อมูลประวัติ / จัดการยา</button>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="patient-list mt-xl mb-xl">
                <h2>ผู้ป่วยสถานะปกติ (Stable)</h2>
                <div className="patient-cards mt-md">
                    {patients.filter(p => p.status === 'stable').map(patient => (
                        <Link href={`/admin/patient/${patient.id}`} key={patient.id} className={`card patient-card status-${patient.status}`}>
                            <div className="patient-card-header">
                                <div>
                                    <h3>{patient.name}</h3>
                                    <p className="text-muted text-sm">อายุ {patient.age} ปี</p>
                                </div>
                                <div className={`status-indicator bg-stable`}></div>
                            </div>
                            <div className="patient-card-body mt-md">
                                <p className="text-muted">No active alerts.</p>
                                <p className="mt-sm text-muted"><strong>💊 ยามื้อถัดไป:</strong> {patient.nextMeds}</p>
                            </div>
                            <div className="patient-card-footer mt-md text-right text-primary" style={{ fontWeight: "bold" }}>
                                ดูรายละเอียด &rarr;
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
