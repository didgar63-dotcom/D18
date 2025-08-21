
import NavBar from "../components/NavBar";

export default function Page(){
  return (
    <>
      <NavBar/>
      <main className="container py-12">
        <h1 className="text-3xl font-bold text-blue-900 mb-4">به آکادمی دیدگر خوش آمدید</h1>
        <p className="text-gray-600">یادگیری با کیفیت، آینده‌ای روشن.</p>
      </main>
      <footer className="text-center py-6 bg-blue-900 text-white">© 2025 آکادمی دیدگر</footer>
    </>
  );
}
