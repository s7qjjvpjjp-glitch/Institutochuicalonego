import {entrar,sair} from './auth/actions'
import {sessao} from '@/lib/auth/session'
import {salvar} from '@/server/actions'
import type {Pendencia} from '@/types'

export const dynamic='force-dynamic'
export default async function Central({searchParams}:{searchParams:Promise<{erro?:string}>}){
 const s=await sessao()
 const {erro}=await searchParams
 const aviso=<p>Ambiente de treinamento · Use somente dados fictícios. Nenhuma mensagem será enviada.</p>
 if(!s)return <main className="login"><h1>Central do Instituto</h1>{aviso}
 {process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?
 <form action={entrar}><label>E-mail<input type="email" autoComplete="username" name="email" required/></label>
 <label>Senha<input name="senha" autoComplete="current-password" type="password" required/></label>
 {erro&&<p role="alert">Verifique suas credenciais e o acesso da conta.</p>}<button>Entrar</button></form>
 :<p role="status">Aguardando configuração do Supabase.</p>}</main>
 const {db,papel}=s
 const [fila,historico,info]=await Promise.all([
 db.from('pendencias').select('*').eq('encerrado',false).order('prazo'),
 db.from('mensagens').select('pendencia,texto').order('criado_em'),
 db.from('informacoes').select('id,assunto,texto,validade').order('assunto')])
 const editar=papel!=='profissional'
 return <main><header><h1>Central do Instituto</h1><form action={sair}><button>Sair</button></form></header>{aviso}
 {erro&&<p role="alert">Ação não concluída. Verifique os campos, o código e as permissões.</p>}
 {fila.error||historico.error||info.error ? <p role="alert">Falha ao carregar dados. Atualize antes de continuar.</p> :
 <div className="grid"><section><h2>Conversas e pendências</h2>
 {editar&&<form action={salvar}><label>Código fictício<input name="codigo" pattern="FICT-[0-9]{2,5}" placeholder="FICT-01" required/></label>
 <label>Pedido<textarea name="pedido" maxLength={1500} required/></label>
 <label>Próxima ação<input name="proxima" required/></label>
 <label>Prazo em Vilhena<input type="datetime-local" name="prazo" required/></label>
 <button name="tipo" value="abrir">Assumir pedido</button></form>}
 {fila.data?.length===0&&<p>Sem pedidos em aberto.</p>}
 {(fila.data as Pendencia[]).map(p=><article key={p.id}><h3>{p.codigo} · {p.responsavel===s.id?'Sob minha responsabilidade':'Outro responsável'}</h3>
 <p>{p.pedido}</p><strong>{p.proxima}</strong>
 <p>{Date.parse(p.prazo)<Date.now()?'Vencido · ':''}{new Date(p.prazo).toLocaleString('pt-BR',{timeZone:'America/Porto_Velho'})}</p>
 {historico.data?.filter(m=>m.pendencia===p.id).map((m,i)=><blockquote key={i}>{m.texto}</blockquote>)}
 {editar&&<form action={salvar}><input type="hidden" name="id" value={p.id}/><label>Resposta simulada<textarea name="texto" required/></label>
 <button name="tipo" value="responder">Registrar resposta</button>
 <button formNoValidate name="tipo" value="encerrar">Encerrar pedido</button></form>}</article>)}</section>
 <aside><h2>Informações aprovadas</h2>{papel==='direcao'&&<form action={salvar}>
 <label>Assunto<input name="assunto" required/></label><label>Texto aprovado<textarea name="texto" required/></label>
 <label>Válido até<input name="validade" type="date" required/></label>
 <button name="tipo" value="aprovar">Aprovar informação</button></form>}
 {info.data?.map(i=><article key={i.id}><h3>{i.assunto}</h3><p>{i.texto}</p><small>Até {i.validade}</small></article>)}</aside></div>}</main>
}
