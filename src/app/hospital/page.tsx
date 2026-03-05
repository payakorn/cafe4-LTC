export default function HospitalPage() {
    return (
        <div className="container dashboard-container">
            <header className="mb-xl">
                <h1>ติดต่อโรงพยาบาล</h1>
                <p className="text-muted text-lg">ช่องทางการสื่อสารโดยตรงกับทีมแพทย์ของคุณ</p>
            </header>

            <div className="card mb-lg text-center bg-primary-light border-primary">
                <div style={{ fontSize: "48px", marginBottom: "8px" }}>🏥</div>
                <h2>โรงพยาบาลทั่วไปประจำจังหวัด</h2>
                <h3 className="text-muted mt-sm mb-sm">อาคาร 1 ห้อง 405</h3>
                <p className="text-success text-lg" style={{ fontWeight: 700 }}>เชื่อมต่อการดูแลโดย พญ. สมศรี</p>
            </div>

            <div className="card mb-xl text-center border-accent bg-accent-light">
                <h3>ต้องการแจ้งอาการกับผู้ดูแล?</h3>
                <button className="btn btn-primary mt-md w-full" style={{ padding: "20px", backgroundColor: "var(--accent)", fontSize: "24px" }}>
                    📞 โทรหาผู้ดูแลทันที
                </button>
            </div>

            <h2>ข้อความล่าสุด</h2>
            <div className="card mt-md mb-lg">
                <div className="flex justify-between items-center mb-sm">
                    <h3 className="m-0">พญ. สมศรี <span className="text-sm text-muted">อายุรแพทย์หัวใจ</span></h3>
                    <span className="text-sm text-muted">เมื่อวาน 16:00 น.</span>
                </div>
                <p className="text-lg">อัตราการเต้นของหัวใจเฉลี่ยของคุณในสัปดาห์นี้ปกติดีมากค่ะ ขอให้หมั่นออกกำลังกายแบบนี้ต่อไปนะคะ</p>
                <button className="btn btn-secondary mt-md">ตอบกลับ</button>
            </div>

            <div className="card mt-md">
                <div className="flex justify-between items-center mb-sm">
                    <h3 className="m-0">ระบบอัตโนมัติ</h3>
                    <span className="text-sm text-muted">12 ต.ค. 09:00 น.</span>
                </div>
                <p className="text-lg">ยืนยันนัดหมายเจาะเลือดประจำเดือนในวันอังคารหน้า</p>
                <button className="btn btn-secondary mt-md">ดูรายละเอียด</button>
            </div>

            <button className="btn btn-primary mt-xl" style={{ width: "100%", padding: "24px" }}>
                ส่งข้อความใหม่
            </button>
            <button className="btn text-danger mt-md" style={{ width: "100%", padding: "24px", backgroundColor: "#FEE2E2", border: "1px solid #EF4444" }}>
                ติดต่อฉุกเฉิน
            </button>
        </div>
    );
}
