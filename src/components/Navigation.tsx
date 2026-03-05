"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Navigation.css";

export default function Navigation() {
  const pathname = usePathname();

  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav className="bottom-nav">
      <div className="nav-container">
        <Link href="/" className="nav-item">
          <div className="nav-icon">🏠</div>
          <span>หน้าหลัก</span>
        </Link>
        <Link href="/medications" className="nav-item">
          <div className="nav-icon">💊</div>
          <span>ยา</span>
        </Link>
        <Link href="/exercises" className="nav-item">
          <div className="nav-icon">🧘</div>
          <span>ออกกำลังกาย</span>
        </Link>
        <Link href="/wearables" className="nav-item">
          <div className="nav-icon">⌚</div>
          <span>สุขภาพ</span>
        </Link>
        <Link href="/hospital" className="nav-item">
          <div className="nav-icon">🏥</div>
          <span>โรงพยาบาล</span>
        </Link>
        <Link href="/admin" className="nav-item text-accent">
          <div className="nav-icon">👨‍⚕️</div>
          <span>ผู้ดูแล</span>
        </Link>
      </div>
    </nav>
  );
}
