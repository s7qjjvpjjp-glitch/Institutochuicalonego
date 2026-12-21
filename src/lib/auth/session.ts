import 'server-only'
import {banco} from '@/lib/supabase/server'
import type {Papel} from '@/types'

export async function sessao(gravar=false){
 const db=await banco(gravar)
 if(!db) return null
 const {data:{user}}=await db.auth.getUser()
 if(!user)return null
 const {data}=await db.from('perfis').select('papel').eq('id',user.id).eq('ativo',true).maybeSingle()
 if(!data)return null
 return {db,id:user.id,papel:data.papel as Papel}
}
