
import NavBar from "../../components/NavBar";

async function getCourses(){
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/courses`, { cache: 'no-store' });
  if(!res.ok) return [];
  return res.json();
}

export default async function Page(){
  const courses = await getCourses();
  return (
    <>
      <NavBar/>
      <main className="container py-8">
        <h1 className="text-2xl font-bold mb-4">دوره‌ها</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {courses.map((c)=> <div key={c.slug} className="card p-4 bg-white rounded">{c.title}</div>)}
        </div>
      </main>
    </>
  );
}
