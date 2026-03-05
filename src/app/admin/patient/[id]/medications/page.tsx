import Link from 'next/link';
import "../PatientDetail.css";
import { use } from 'react';

export default function AdminMedicationsPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    const patient = { name: "สมศรี ใจดี" };

    return (
        <div className="admin-page">
            <Link href={`/admin/patient/${unwrappedParams.id}`} className="btn btn-secondary mb-lg">
                &larr; กลับไปข้อมูลผู้ป่วย
            </Link>

            <header className="admin-header">
                <h1>จัดการยา: {patient.name}</h1>
                <p className="text-muted">เพิ่ม หรือ แก้ไขตารางการทานยาสำหรับผู้ป่วย</p>
            </header>

            <div className="card mt-xl max-w-2xl">
                <h2>เพิ่มรายการยาใหม่ (Add Medication)</h2>
                <form className="mt-md flex-col gap-md">
                    <div className="form-group flex-col gap-sm">
                        <label>ชื่อยา / ตัวยา</label>
                        <input type="text" className="form-control" placeholder="เช่น Aspirin 100mg" />
                    </div>

                    <div className="form-group flex-col gap-sm mt-md">
                        <label>เวลาที่ต้องทาน</label>
                        <input type="time" className="form-control" />
                    </div>

                    <div className="grid grid-cols-2 gap-md mt-md">
                        <div className="form-group flex-col gap-sm">
                            <label>จำนวนโดสทั้งหมด</label>
                            <input type="number" className="form-control" placeholder="เช่น 30" />
                        </div>
                        <div className="form-group flex-col gap-sm">
                            <label>จำนวนโดสคงเหลือของผู้ป่วย</label>
                            <input type="number" className="form-control" placeholder="เช่น 15" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md mt-md">
                        <div className="form-group flex-col gap-sm">
                            <label>จำนวนโดสที่โรงพยาบาลจ่ายให้</label>
                            <input type="number" className="form-control" placeholder="เช่น 30" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md mt-md">
                        <div className="form-group flex-col gap-sm">
                            <label>วันที่เริ่มทาน</label>
                            <input type="date" className="form-control" />
                        </div>
                        <div className="form-group flex-col gap-sm">
                            <label>วันที่สิ้นสุด</label>
                            <input type="date" className="form-control" />
                        </div>
                    </div>

                    <div className="form-group flex-col gap-sm mt-md">
                        <label>คำแนะนำเพิ่มเติม</label>
                        <textarea className="form-control" placeholder="เช่น ทานหลังอาหารทันที" rows={3}></textarea>
                    </div>

                    <button type="button" className="btn btn-primary mt-lg w-full">บันทึกรายการยา</button>
                </form>
            </div>

            <div className="mt-xl max-w-2xl">
                <h2>รายการยาปัจจุบัน</h2>
                <div className="card mt-md">
                    <div className="flex justify-between items-center border-b pb-sm mb-sm border-surface-alt">
                        <div>
                            <h3>Aspirin 100mg</h3>
                            <p className="text-muted">ทานเวลา: 13:00</p>
                            <p className="text-sm text-primary mt-sm" style={{ fontWeight: 600 }}>คงเหลือ: 15 เม็ด</p>
                        </div>
                        <button className="btn btn-secondary text-danger">ลบ</button>
                    </div>
                    <div className="flex justify-between items-center pt-sm">
                        <div>
                            <h3>Metformin 500m</h3>
                            <p className="text-muted">ทานเวลา: 08:00, 18:00</p>
                            <p className="text-sm text-accent mt-sm" style={{ fontWeight: 600 }}>คงเหลือ: 10 เม็ด (ใกล้หมด)</p>
                        </div>
                        <button className="btn btn-secondary text-danger">ลบ</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
