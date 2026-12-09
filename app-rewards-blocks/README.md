# Guper Loyalty Rewards (VTEX IO)

Blocos de vitrine do cashback Guper para lojas VTEX IO.

Este app **nao fica na App Store da VTEX**. Cada cliente publica uma copia dentro
da propria conta VTEX, por isso ele aparece como `<conta>.rewards` (ex.:
`b2cimpulsmx.rewards`). O codigo e o mesmo; o que muda e a conta onde foi publicado
e a configuracao preenchida no admin.

## Blocos

| Bloco | Onde usar | O que mostra |
|---|---|---|
| `cashback` | pagina de produto (PDP) | quanto o cliente ganha de cashback naquele produto |
| `rewards-top-bar` | cabecalho | saldo de cashback do cliente logado |
| `rewards-widget` | qualquer lugar | botao flutuante + popup de saldo |

> O `rewards-widget` ainda tem conteudo fixo (imagens, percentuais, vigencia e
> textos). Antes de usa-lo em uma loja nova, revise
> `react/components/rewards-widget/index.tsx`.

## Como publicar em uma conta

1. **`manifest.json`** — dois campos:
   - `vendor`: trocar `guper` pela conta VTEX da loja (ex.: `b2cimpulsmx`)
   - `policies` → `outbound-access`: trocar `CHANGEME.myguper.com` pelo host da
     organizacao na Guper (ex.: `impuls.myguper.com`)

   O host da policy precisa ser **igual** ao `guperHost` configurado no passo 4.
   O VTEX IO bloqueia qualquer chamada para host nao declarado aqui — e a chamada
   falha em silencio, sem erro na tela.

2. **Publicar**

   ```sh
   vtex login <conta>
   vtex use <workspace>
   vtex publish
   vtex deploy
   ```

3. **Instalar**

   ```sh
   vtex install <conta>.rewards@<versao>
   ```

4. **Configurar** no admin da VTEX, em *Apps > Guper Loyalty Rewards*:

   | Campo | Exemplo | Obrigatorio |
   |---|---|---|
   | `guperHost` | `impuls.myguper.com` | sim |
   | `apiKey` | credencial da org na Guper | sim |
   | `apiToken` | credencial da org na Guper | sim |
   | `organizationInterface` | `b2cimpulsmx` | sim |
   | `storeId` | `1` | nao (padrao `1`) |
   | `formId` | id do formulario de Data Capture | nao |
   | `formSource` | `vtex` | nao (padrao `vtex`) |

   **Credencial nao vai no codigo.** Sem essas configuracoes o app falha com a
   lista do que faltou, em vez de chamar o host errado.

5. **Declarar os blocos** no tema da loja, ex.:

   ```json
   {
     "store.product": {
       "children": ["cashback"]
     }
   }
   ```

## Textos e moeda

Os textos ficam em `messages/` (`en`, `es`, `pt`) e a moeda sai do runtime da
VTEX. Para mudar a redacao de uma loja, edite o `messages/` — **nao** o componente.
Fork de componente por causa de texto foi o que ja produziu copias divergentes
entre clientes.

## Valores

Todo valor que vem da API da Guper esta em **centavos**. Os componentes dividem
por 100 na hora de exibir.
