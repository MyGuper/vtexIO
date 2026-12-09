import { IOClients } from '@vtex/api'

/**
 * O cliente da Guper nao entra aqui de proposito: ele depende das configuracoes
 * do app, que so podem ser lidas dentro do request. Ver node/settings.ts.
 */
export class Clients extends IOClients {}
