import { useIntl } from 'react-intl'
import { useRuntime } from 'vtex.render-runtime'

/**
 * Formata um valor da Guper (sempre em centavos) na moeda e no idioma da loja.
 *
 * Moeda e locale saem do runtime da VTEX, nao de constante: o mesmo app roda
 * em contas de paises diferentes.
 */
export function useMoney() {
  const intl = useIntl()
  const { culture } = useRuntime()

  return (cents: number) =>
    intl.formatNumber(cents / 100, {
      style: 'currency',
      currency: culture.currency,
    })
}
