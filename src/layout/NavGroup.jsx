import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './NavGroup.module.css'

export default function NavGroup({ category, expanded, onToggle, collapsed }) {
  const isOpen = expanded[category.id]

  if (collapsed) {
    return (
      <div className={styles.collapsedGroup}>
        {category.items.map(item => (
          <NavLink
            key={item.id}
            to={item.external ? '#' : item.path}
            onClick={item.external ? (e => { e.preventDefault(); window.open(item.external, '_blank') }) : undefined}
            className={({ isActive }) => `${styles.collapsedItem} ${isActive ? styles.activeCollapsed : ''}`}
            title={item.label}
          >
            {item.label.slice(0, 2)}
          </NavLink>
        ))}
      </div>
    )
  }

  return (
    <div className={styles.group}>
      <button className={styles.groupHeader} onClick={() => onToggle(category.id)}>
        <span className={styles.arrow}>{isOpen ? '▾' : '▸'}</span>
        <span className={styles.groupTitle}>{category.title}</span>
      </button>
      {isOpen && (
        <div className={styles.groupItems}>
          {category.items.map(item => {
            if (item.children) {
              return (
                <SubGroup key={item.id} item={item} />
              )
            }
            if (item.external) {
              return (
                <a
                  key={item.id}
                  href={item.external}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.item}
                >
                  {item.label}
                  <span className={styles.externalIcon}>↗</span>
                </a>
              )
            }
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </NavLink>
            )
          })}
        </div>
      )}
    </div>
  )
}

function SubGroup({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.subGroup}>
      <button className={styles.subHeader} onClick={() => setOpen(!open)}>
        <span className={styles.arrow}>{open ? '▾' : '▸'}</span>
        {item.label}
      </button>
      {open && (
        <div className={styles.subItems}>
          {item.children.map(child => (
            <NavLink
              key={child.id}
              to={child.path}
              className={({ isActive }) => `${styles.subItem} ${isActive ? styles.active : ''}`}
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}
