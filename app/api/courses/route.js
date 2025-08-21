
export async function GET(){
  const data=[
    {title:"دوره برنامه‌نویسی",slug:"coding",summary:"شروع تا پیشرفته",price:0},
    {title:"طراحی وب",slug:"web",summary:"UI/UX",price:0}
  ];
  return Response.json(data);
}
