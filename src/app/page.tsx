import "./Dashboard.css";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="container dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>สวัสดีตอนเช้า <span className="text-primary">สมศรี</span></h1>
          <p className="text-muted text-lg">สรุปข้อมูลสุขภาพประจำวันของคุณ</p>
        </div>
        <div className="avatar-placeholder">ส</div>
      </header>

      <section className="grid grid-cols-2 gap-lg vitals-grid">
        <div className="card vital-card">
          <div className="flex justify-between items-center mb-sm">
            <h3 className="m-0">อัตราการเต้นหัวใจ</h3>
            <span className="icon">❤️</span>
          </div>
          <div className="vital-val">72 <span className="text-sm text-muted">bpm</span></div>
          <p className="text-success text-sm mt-xs">ปกติ</p>
        </div>

        <div className="card vital-card">
          <div className="flex justify-between items-center mb-sm">
            <h3 className="m-0">ก้าวเดิน</h3>
            <span className="icon">🚶‍♂️</span>
          </div>
          <div className="vital-val">2,450</div>
          <p className="text-muted text-sm mt-xs">เป้าหมาย: 5000</p>
        </div>
      </section>

      <section className="card action-card mt-xl border-accent bg-accent-light">
        <div className="flex items-center gap-md">
          <div className="icon-large">💊</div>
          <div className="flex-1">
            <h2 className="m-0">ยาที่ต้องทานมื้อต่อไป</h2>
            <p className="text-lg"><strong>Aspirin 100mg</strong> เวลา 13:00 น.</p>
          </div>
          <Link href="/medications" className="btn btn-primary">ดูทั้งหมด</Link>
        </div>
      </section>

      <section className="card action-card mt-lg border-primary bg-primary-light">
        <div className="flex items-center gap-md">
          <div className="icon-large">🧘‍♀️</div>
          <div className="flex-1">
            <h2 className="m-0">ออกกำลังกายประจำวัน</h2>
            <p className="text-lg">ฝึกการทรงตัว 10 นาที</p>
          </div>
          <Link href="/exercises" className="btn btn-primary">เริ่มเลย</Link>
        </div>
      </section>

      <section className="card hospital-status mt-lg text-center border-accent bg-accent-light">
        <div className="icon-large mb-sm">👨‍⚕️</div>
        <h3>ต้องการความช่วยเหลือ?</h3>
        <p className="text-muted text-lg mb-md">ผู้ดูแลของคุณพร้อมให้คำปรึกษาตลอดเวลา</p>
        <button className="btn btn-primary w-full py-lg font-bold" style={{ padding: "16px", backgroundColor: "var(--accent)", fontSize: "24px" }}>
          📞 โทรหาผู้ดูแล
        </button>
      </section>

      <section className="card hospital-status mt-lg text-center">
        <div className="icon-large mb-sm">🏥</div>
        <h3>เชื่อมต่อโรงพยาบาลแล้ว</h3>
        <p className="text-muted">ซิงค์ล่าสุด: 10 นาทีที่แล้ว ไม่มีข้อความใหม่จากแพทย์</p>
        <Link href="/hospital" className="btn btn-secondary mt-md">เปิดหน้าต่างติดต่อแพทย์</Link>
      </section>
    </div>
  );
}
