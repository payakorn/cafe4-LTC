import "./Exercises.css";

export default function ExercisesPage() {
    const exercises = [
        { title: "ยกขาขณะนั่ง", duration: "5 นาที", difficulty: "ง่าย", image: "🦵" },
        { title: "ดันกำแพง", duration: "3 นาที", difficulty: "ง่าย", image: "🧘" },
        { title: "ฝึกเดินทรงตัว", duration: "10 นาที", difficulty: "ปานกลาง", image: "🚶" }
    ];

    return (
        <div className="container dashboard-container">
            <header className="mb-xl">
                <h1>ป้องกันการหกล้ม</h1>
                <p className="text-muted text-lg">วิดีโอแนะนำการออกกำลังกายประจำวันเพื่อเพิ่มการทรงตัว</p>
            </header>

            <div className="video-hero card mb-xl text-center">
                <div className="video-placeholder">
                    <span className="play-btn">▶️</span>
                </div>
                <h2 className="mt-md">วิดีโอแนะนำสำหรับวันนี้</h2>
                <p className="text-muted">ลดความเสี่ยงหกล้ม 15 นาที</p>
                <button className="btn btn-primary mt-sm w-full">เริ่มวิดีโอ</button>
            </div>

            <h2>ท่าออกกำลังกายอื่นๆ</h2>
            <div className="grid grid-cols-2 gap-md mt-md">
                {exercises.map((ex, idx) => (
                    <div key={idx} className="card exercise-card">
                        <div className="ex-icon">{ex.image}</div>
                        <h3>{ex.title}</h3>
                        <p className="text-muted">{ex.duration} • {ex.difficulty}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
