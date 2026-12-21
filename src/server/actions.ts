'use server'
import {revalidatePath} from 'next/cache'
import {redirect} from 'next/navigation'
import {sessao} from '@/lib/auth/session'

function campo(f:FormData,k:string){
 const v=String(f.get(k)||'').trim()
 if(!v) redirect('/?erro=dados')
 return v
}
export async function salvar(f:FormData){
 const s=await sessao(true)
 if(!s||s.papel==='profissional')redirect('/?erro=acesso')
 const {db}=s
 const tipo=campo(f,'tipo')
 const valor=(k:string)=>campo(f,k)
 if(tipo==='abrir'){
  const {error}=await db.from('pendencias').insert({codigo:valor('codigo'),pedido:valor('pedido'),proxima:valor('proxima'),prazo:valor('prazo')+':00-04:00'})
  if(error)redirect('/?erro=dados')
 }else if(tipo==='aprovar'&&s.papel==='direcao'){
  const {error}=await db.from('informacoes').insert({assunto:valor('assunto'),texto:valor('texto'),validade:valor('validade')})
  if(error)redirect('/?erro=dados')
 }else if(tipo==='responder'){
  const {error}=await db.from('mensagens').insert({pendencia:valor('id'),texto:valor('texto')})
  if(error)redirect('/?erro=dados')
 }else if(tipo==='encerrar'){
  const {error}=await db.from('pendencias').update({encerrado:true}).eq('id',valor('id')).select('id').single()
  if(error)redirect('/?erro=dados')
 }else redirect('/?erro=acesso')
 revalidatePath('/')
 redirect('/')
}
