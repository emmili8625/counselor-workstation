import styles from './PrivacyBadge.module.css'

export default function PrivacyBadge() {
  return (
    <span className={styles.badge} title="仅本地存储，禁止联网/分享/发布">
      🔒 仅本地存储 — 禁止联网、分享或发布于任何平台
    </span>
  )
}
