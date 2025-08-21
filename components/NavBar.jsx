
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar(){
  const pathname = usePathname();
  const item = (href,label) => <Link href={href} className={`px-3 py-2 rounded ${pathname===href ? 'bg-blue-100' : ''}`}>{label}</Link>;
  return (
    <header className="bg-blue-900 text-white sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3">
        <div className="font-bold text-lg">آکادمی دیدگر</div>
        <nav className="flex gap-2 items-center">
          {item("/", "خانه")}
          {item("/courses", "دوره‌ها")}
          {item("/teachers", "اساتید")}
          {item("/contact", "تماس")}
          {item("/login", "ورود")}
        </nav>
      </div>
    </header>
  );
}
