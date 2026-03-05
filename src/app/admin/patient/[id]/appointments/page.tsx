import Link from 'next/link';
import "../PatientDetail.css";
import { use } from 'react';

export default function AdminAppointmentsPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    const patient = { name: "สมศรี ใจดี" };

    return (
        <div className="admin-page">
            <Link href={`/admin/patient/${unwrappedParams.id}`} className="btn btn-secondary mb-lg">
                &larr; กลับไปข้อมูลผู้ป่วย
            </Link>

            <header className="admin-header">
                <h1>นัดหมาย: {patient.name}</h1>
                <p className="text-muted">จัดการตารางนัดพบแพทย์หรือโรงพยาบาล</p>
            </header>

            <div className="card mt-xl max-w-2xl">
                <h2>เพิ่มนัดหมายใหม่ (New Appointment)</h2>
                <form className="mt-md flex-col gap-md">
                    <div className="form-group flex-col gap-sm">
                        <label>หัวข้อนัดหมาย</label>
                        <input type="text" className="form-control" placeholder="เช่น ตรวจสุขภาพประจำปี" />
                    </div>

                    <div className="grid grid-cols-2 gap-md mt-md">
                        <div className="form-group flex-col gap-sm">
                            <label>วันที่</label>
                            <input type="date" className="form-control" />
                        </div>
                        <div className="form-group flex-col gap-sm">
                            <label>เวลา</label>
                            <input type="time" className="form-control" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md mt-md">
                        <div className="form-group flex-col gap-sm">
                            <label>สถานที่ / โรงพยาบาล</label>
                            <input type="text" className="form-control" placeholder="รพ.ทั่วไปประจำจังหวัด" />
                        </div>
                        <div className="form-group flex-col gap-sm">
                            <label>ห้อง / อาคาร</label>
                            <input type="text" className="form-control" placeholder="เช่น อาคาร 1 ห้อง 405" />
                        </div>
                    </div>

                    <div className="form-group flex-col gap-sm mt-md">
                        <label>ชื่อแพทย์ผู้ดูแล</label>
                        <input type="text" className="form-control" placeholder="เช่น พญ. สมศรี ตรวจภายใน" />
                    </div>

                    <button type="button" className="btn btn-primary mt-lg w-full">บันทึกนัดหมาย</button>
                </form>
            </div>
        </div>
    );
}
