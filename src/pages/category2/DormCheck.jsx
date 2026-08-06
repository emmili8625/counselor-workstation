import { useState } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import styles from './Category2.module.css'

export default function DormCheck() {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [checkLink, setCheckLink] = useState('')
  const [expiry, setExpiry] = useState(30)
  const [results, setResults] = useState([])

  const getLocation = () => {
    setLoading(true)
    setError('')
    if (!navigator.geolocation) {
      setError('浏览器不支持定位功能，请使用手机浏览器或 Chrome')
      setLoading(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          time: new Date().toLocaleString('zh-CN'),
        })
        setLoading(false)
      },
      (err) => {
        setError('获取位置失败：' + (err.message || '请检查定位权限'))
        setLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const generateCheckLink = () => {
    if (!location) return
    const token = 'check_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)
    const expiresAt = Date.now() + expiry * 60 * 1000
    // 生成定位查寝邀请链接（实际使用中通过二维码或微信发送给学生）
    const link = `${window.location.origin}/#/check-in/${token}?lat=${location.lat}&lng=${location.lng}&expires=${expiresAt}`
    setCheckLink(link)
    // 保存到记录
    const newResult = {
      id: token,
      time: new Date().toLocaleString('zh-CN'),
      location: `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
      expiry: new Date(expiresAt).toLocaleString('zh-CN'),
      status: '进行中',
      checkedIn: 0,
    }
    const updated = [newResult, ...results]
    setResults(updated)
    localStorage.setItem('counselor_dorm_checks', JSON.stringify(updated))
  }

  const copyLink = () => {
    navigator.clipboard.writeText(checkLink).then(() => alert('链接已复制到剪贴板！可发送给学生进行定位签到'))
  }

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>📍 定位查寝</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.dormPanel}>
        <h2>发起定位查寝</h2>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 20 }}>
          获取您当前的位置信息，生成一次性定位签到链接，发送给学生完成查寝
        </p>

        <div className={styles.dormMap}>
          {loading ? '🔄 获取位置中...' :
           location ? `📍 当前位置: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}\n精度: ±${Math.round(location.accuracy)}m\n获取时间: ${location.time}` :
           error ? `⚠️ ${error}` :
           '📍 点击下方按钮获取当前位置'}
        </div>

        {error && <div style={{ color: 'var(--color-danger)', fontSize: 13, marginBottom: 12 }}>{error}</div>}

        <div className={styles.dormActions}>
          <button className={styles.btnPrimary} onClick={getLocation} disabled={loading}>
            {loading ? '获取中...' : location ? '🔄 重新定位' : '📍 获取当前位置'}
          </button>
        </div>

        {location && (
          <div style={{ marginTop: 20, textAlign: 'left', background: 'var(--color-bg-card)', padding: 16, borderRadius: 'var(--radius)', border: '1px solid var(--color-border)' }}>
            <label style={{ fontSize: 13, fontWeight: 500 }}>链接有效期（分钟）</label>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, marginBottom: 12 }}>
              {[10, 30, 60].map(m => (
                <button key={m} className={expiry === m ? styles.btnPrimary : styles.btnOutline} onClick={() => setExpiry(m)} style={{ fontSize: 12, padding: '6px 14px' }}>{m} 分钟</button>
              ))}
            </div>
            <button className={styles.btnPrimary} onClick={generateCheckLink} style={{ width: '100%' }}>🔗 生成查寝链接</button>
            {checkLink && (
              <div style={{ marginTop: 12 }}>
                <div className={styles.dormLink}>{checkLink}</div>
                <button className={styles.btnOutline} onClick={copyLink} style={{ marginTop: 8, width: '100%' }}>📋 复制链接</button>
                <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 8 }}>将链接发送给学生，学生点击后授权位置即可完成签到。系统会自动判断是否在寝室范围内。</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
