import "./Wearables.css";

export default function WearablesPage() {
    return (
        <div className="container dashboard-container">
            <header className="mb-xl">
                <h1>ข้อมูลสุขภาพ</h1>
                <p className="text-muted text-lg">ข้อมูลสุขภาพที่ซิงค์จากอุปกรณ์สวมใส่ของคุณ</p>
            </header>

            <section className="card sync-status mb-xl">
                <div className="flex items-center gap-md">
                    <div className="icon-large text-success">⌚</div>
                    <div>
                        <h2>Apple Watch</h2>
                        <p className="text-success font-bold">เชื่อมต่อแล้ว • เพิ่งซิงค์ข้อมูล</p>
                    </div>
                </div>
                <button className="btn btn-secondary w-full mt-md">ซิงค์อุปกรณ์อีกครั้ง</button>
            </section>

            <h2>รวบรวมข้อมูลวันนี้</h2>
            <div className="grid grid-cols-2 gap-md mt-md mb-xl">
                <div className="card metric-card">
                    <p className="text-muted">อัตราเต้นหัวใจเฉลี่ย</p>
                    <h3>72 bpm</h3>
                    <p className="text-success text-sm">ปกติ</p>
                </div>
                <div className="card metric-card">
                    <p className="text-muted">ออกซิเจนในเลือด</p>
                    <h3>98%</h3>
                    <p className="text-success text-sm">ปกติ</p>
                </div>
                <div className="card metric-card">
                    <p className="text-muted">คุณภาพการนอน</p>
                    <h3>7.5 ชม.</h3>
                    <p className="text-muted text-sm">เป้าหมาย: 8 ชม.</p>
                </div>
                <div className="card metric-card">
                    <p className="text-muted">พลังงานที่ใช้</p>
                    <h3>350 kcal</h3>
                    <p className="text-success text-sm">เป็นไปตามเป้า</p>
                </div>
            </div>
        </div>
    );
}
