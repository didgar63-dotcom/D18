
"use client";
import NavBar from "../../components/NavBar";
import { useState } from "react";

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const submit=async(e)=>{ e.preventDefault(); const res=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})}); const data=await res.json(); if(res.ok){ localStorage.setItem('token', data.token); alert('ورود موفق'); } else alert(data.error||'خطا'); }
  return (
    <>
      <NavBar/>
      <main className="container py-8">
        <form onSubmit={submit} className="card p-4 max-w-md mx-auto">
          <label className="flex flex-col gap-2"><span>ایمیل</span><input value={email} onChange={(e)=>setEmail(e.target.value)} className="border p-2 rounded" type="email" required/></label>
          <label className="flex flex-col gap-2 mt-2"><span>رمز</span><input value={password} onChange={(e)=>setPassword(e.target.value)} className="border p-2 rounded" type="password" required/></label>
          <button className="btn btn-primary mt-4" type="submit">ورود</button>
        </form>
      </main>
    </>
  );
}
