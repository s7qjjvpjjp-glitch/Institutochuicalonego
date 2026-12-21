'use server'
import {redirect} from 'next/navigation'
import {banco} from '@/lib/supabase/server'

export async function entrar(form:FormData){
 const db=await banco(true)
 if(!db)redirect('/')
 const email=String(form.get('email')||'').trim()
 const password=String(form.get('senha')||'')
 const {data,error}=await db.auth.signInWithPassword({email,password})
 if(error||!data.user)redirect('/?erro=login')
 const perfil=await db.from('perfis').select('id').eq('id',data.user.id).eq('ativo',true).maybeSingle()
 if(!perfil.data){
  await db.auth.signOut({scope:'local'})
  redirect('/?erro=login')
 }
 redirect('/')
}
export async function sair(){
 const db=await banco(true)
 if(db)await db.auth.signOut({scope:'local'})
 redirect('/')
}
