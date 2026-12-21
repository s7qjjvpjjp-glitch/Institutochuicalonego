import 'server-only'
import {createServerClient} from '@supabase/ssr'
import {cookies} from 'next/headers'

export async function banco(gravarCookies=false){
 const jar=await cookies()
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
 if(!url||!key) return null
 return createServerClient(url,key,{cookies:{
  getAll:()=>jar.getAll(),
  setAll(items){
   if(gravarCookies) for(const {name,value,options} of items)
    jar.set(name,value,{...options,httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production'})
  }
 }})
}
