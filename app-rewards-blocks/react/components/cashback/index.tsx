import React from "react"

import { useIntl } from 'react-intl'
import { useProduct } from 'vtex.product-context'

import { useMoney } from "../../hooks/useMoney";
import { useRewards } from "../../hooks/useRewards";
import styles from "./styles.css"

export default function Cashback() {
  const intl = useIntl()
  const formatMoney = useMoney()
  const productContext = useProduct();

  const { selectedItem, selectedQuantity } = productContext ?? {}

  const price = selectedItem?.sellers?.[0]?.commertialOffer?.ListPrice

  const items = selectedItem && selectedQuantity && price ? [{ id: selectedItem.itemId, name: selectedItem.name, quantity: selectedQuantity, price }] : undefined

  const { data } = useRewards(items)

  const cashbackValue = data?.cashback?.thisOrder?.accumulating?.total

  if(!cashbackValue) return <></>;

  return (
    <div className={styles.container}>
      {intl.formatMessage(
        { id: 'store/rewards.cashback.pdp' },
        { value: formatMoney(cashbackValue) }
      )}
    </div>
  )
}
