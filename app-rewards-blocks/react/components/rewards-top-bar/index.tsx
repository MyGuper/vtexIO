import React from "react";

import { useIntl } from 'react-intl'
import { useRenderSession } from 'vtex.session-client';

import { useMoney } from "../../hooks/useMoney";
import { useRewards } from "../../hooks/useRewards";

import styles from "./styles.css";

export default function RewardsTopBar({typeHeader}: {typeHeader: string}) {
  const intl = useIntl()
  const formatMoney = useMoney()
  const { data } = useRewards()
  const { session } = useRenderSession() as any

  const total = data?.cashback?.userBalance?.total
  const email = session?.namespaces?.profile?.email?.value

  if(!email) {
    return <></>;
  }

  const message = intl.formatMessage(
    { id: typeHeader ? 'store/rewards.topbar.balance' : 'store/rewards.topbar.balanceLong' },
    { value: formatMoney(total || 0) }
  );

  return (
    <div className={ typeHeader ? styles.topBarContainerHeader : styles.topBarContainer}>
      {total !== undefined && <span className={styles.popupPoints}>{message}</span>}
      {!typeHeader && <span className={styles.popupEmail}>{email}</span>}
    </div>
  )
}
