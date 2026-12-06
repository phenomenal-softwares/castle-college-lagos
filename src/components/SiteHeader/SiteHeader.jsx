import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  FaBars,
  FaBookOpen,
  FaBullhorn,
  FaChevronDown,
  FaChalkboardTeacher,
  FaEnvelope,
  FaGraduationCap,
  FaHome,
  FaMapMarkedAlt,
  FaTimes,
  FaUserGraduate,
  FaUsers,
} from 'react-icons/fa'
import { schoolData } from '../../data/schoolData'
import styles from './SiteHeader.module.css'

const mobileNavIcons = {
  Home: FaHome,
  'About Us': FaUsers,
  Academics: FaBookOpen,
  Admissions: FaGraduationCap,
  'Our Campus': FaMapMarkedAlt,
  News: FaBullhorn,
  Contact: FaEnvelope,
  Portal: FaUserGraduate,
}

const portalChildIcons = {
  Student: FaUserGraduate,
  Staff: FaChalkboardTeacher,
  Parent: FaUsers,
}

function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopPortalOpen, setDesktopPortalOpen] = useState(false)
  const [mobilePortalOpen, setMobilePortalOpen] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)
  const menuButtonRef = useRef(null)
  const mobileMenuRef = useRef(null)
  const desktopPortalRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    if (!isHome) return undefined

    let heroObserver
    const observeHero = () => {
      const hero = document.getElementById('home-hero')
      if (!hero) return false

      heroObserver = new IntersectionObserver(([entry]) => {
        setHeroVisible(entry.isIntersecting)
      })
      heroObserver.observe(hero)
      return true
    }

    if (observeHero()) {
      return () => heroObserver?.disconnect()
    }

    const pageObserver = new MutationObserver(() => {
      if (observeHero()) pageObserver.disconnect()
    })
    pageObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      pageObserver.disconnect()
      heroObserver?.disconnect()
    }
  }, [isHome])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handlePointerDown = (event) => {
      if (mobileMenuRef.current?.contains(event.target) || menuButtonRef.current?.contains(event.target)) return
      setMobileOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!desktopPortalOpen) return undefined

    const handlePointerDown = (event) => {
      if (desktopPortalRef.current?.contains(event.target)) return
      setDesktopPortalOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDesktopPortalOpen(false)
        desktopPortalRef.current?.querySelector('button')?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [desktopPortalOpen])

  const closeMenu = () => {
    setMobileOpen(false)
    setMobilePortalOpen(false)
  }

  return (
    <header
      className={`${styles.header} site-header ${mobileOpen ? styles.mobileMenuOpen : ''} ${isHome ? styles.homeHeader : ''} ${
        isHome && !heroVisible ? styles.compactHeader : ''
      }`}
    >
      <div className="container nav-row">
        <Link to="/" className="brand" aria-label="Castle Royal home" onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="Castle Royal Logo"
            className={styles.logo}
            width={48}
            height={48}
          />
          <span>
            <strong>{schoolData.name}</strong>
            <small>{schoolData.shortName}</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {schoolData.navigation.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                delay: shouldReduceMotion ? 0 : index * 0.04,
                ease: 'easeOut',
              }}
            >
              {item.children ? (
                <div
                  ref={desktopPortalRef}
                  className={`${styles.portalMenu} ${desktopPortalOpen ? styles.portalMenuOpen : ''}`}
                  onMouseLeave={() => setDesktopPortalOpen(false)}
                >
                  <button
                    type="button"
                    className={`${styles.portalTrigger} ${pathname.startsWith('/portal') ? 'active' : ''}`}
                    aria-haspopup="menu"
                    aria-expanded={desktopPortalOpen}
                    onClick={() => setDesktopPortalOpen((open) => !open)}
                  >
                    {item.label}
                    <FaChevronDown className={styles.portalChevron} aria-hidden="true" />
                  </button>
                  <div className={styles.portalDropdown} role="menu">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        role="menuitem"
                        onClick={() => {
                          setDesktopPortalOpen(false)
                          closeMenu()
                        }}
                        className={({ isActive }) => (isActive ? 'active' : '')}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {item.label}
                </NavLink>
              )}
            </motion.div>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/admissions" className="button button-primary" onClick={closeMenu}>
            Apply now
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className={`menu-button ${styles.menuButton}`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            ref={mobileMenuRef}
            id="mobile-navigation"
            className={`mobile-menu ${styles.mobileMenu}`}
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 38px) 42px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 38px) 42px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 38px) 42px)' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {schoolData.navigation.map((item, index) => (
              <motion.div
                key={item.label}
                className={`${styles.mobileNavGridItem} ${item.children ? styles.mobilePortalGridItem : ''}`}
                initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18, scale: shouldReduceMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.38,
                  delay: shouldReduceMotion ? 0 : 0.12 + index * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {item.children ? (
                  <div className={styles.mobilePortalMenu}>
                    <button
                      type="button"
                      className={styles.mobilePortalTrigger}
                      aria-expanded={mobilePortalOpen}
                      aria-controls="mobile-portal-navigation"
                      onClick={() => setMobilePortalOpen((open) => !open)}
                    >
                      <span className={styles.mobileNavIcon}>
                        {(() => {
                          const Icon = mobileNavIcons[item.label]
                          return Icon ? <Icon aria-hidden="true" /> : null
                        })()}
                      </span>
                      <span>{item.label}</span>
                      <FaChevronDown
                        className={`${styles.portalChevron} ${mobilePortalOpen ? styles.portalChevronOpen : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobilePortalOpen ? (
                        <motion.div
                          id="mobile-portal-navigation"
                          className={styles.mobilePortalLinks}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {item.children.map((child) => {
                            const ChildIcon = portalChildIcons[child.label]
                            return (
                              <NavLink
                                key={child.to}
                                to={child.to}
                                onClick={closeMenu}
                                className={({ isActive }) => (isActive ? 'active' : '')}
                              >
                                {ChildIcon ? <ChildIcon aria-hidden="true" /> : null}
                                <span>{child.label}</span>
                              </NavLink>
                            )
                          })}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                ) : (
                  (() => {
                    const Icon = mobileNavIcons[item.label]
                    return (
                      <motion.div whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }}>
                        <NavLink
                          to={item.to}
                          onClick={closeMenu}
                          className={({ isActive }) => (isActive ? 'active' : '')}
                        >
                          <span className={styles.mobileNavIcon}>
                            {Icon ? <Icon aria-hidden="true" /> : null}
                          </span>
                          <span>{item.label}</span>
                        </NavLink>
                      </motion.div>
                    )
                  })()
                )}
              </motion.div>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default SiteHeader
