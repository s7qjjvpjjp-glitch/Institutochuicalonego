export type Papel = 'direcao' | 'recepcao' | 'profissional'
export type Pendencia = {
 id:string; codigo:string; pedido:string; responsavel:string
 proxima:string; prazo:string; encerrado:boolean
}
export type ProvedorIA = 'openai' | 'anthropic'
export interface GeradorDeRascunho {
 provedor: ProvedorIA
 sugerir(pedidoFicticio:string, informacoesAprovadas:readonly string[]):Promise<string>
}
