
export async function POST(request){
  const body = await request.json();
  if(!body.email || !body.password) return new Response(JSON.stringify({error:'missing'}), {status:400});
  return Response.json({token:'mock-token', user:{email:body.email}});
}
