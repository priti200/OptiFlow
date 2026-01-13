"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { LogOut, Menu, X, Sun, Moon, LayoutDashboard, ChevronRight } from 'lucide-react'
import { useTheme } from './ThemeProvider'

export default function Navbar() {
    const [user, setUser] = useState<any>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [mounted, setMounted] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const router = useRouter()
    const pathname = usePathname()
    const { theme, toggleTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
        // Check localStorage for user
        const savedUser = localStorage.getItem('user')
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }

        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)

        // Listen for storage changes (login/logout from other tabs)
        const handleStorage = () => {
            const savedUser = localStorage.getItem('user')
            setUser(savedUser ? JSON.parse(savedUser) : null)
        }
        window.addEventListener('storage', handleStorage)
        return () => {
            window.removeEventListener('storage', handleStorage)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        router.push('/login')
    }

    const NavLink = ({ href, children, icon: Icon }: { href: string, children: React.ReactNode, icon?: any }) => {
        const isActive = pathname === href
        return (
            <Link
                href={href}
                className={`flex items-center gap-2 text-sm font-medium transition-colors nav-link
                    ${isActive ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)]'}
                `}
            >
                {Icon && <Icon size={16} />}
                {children}
            </Link>
        )
    }

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'pt-4 px-4' : 'pt-0 px-0'}`}>
            <nav className={`max-w-6xl mx-auto transition-all duration-300 
                ${scrolled
                    ? 'bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] shadow-lg rounded-2xl px-6 py-3'
                    : 'bg-transparent px-6 py-4 border-b border-transparent'
                }`}>

                <div className="flex items-center justify-between">
                    {/* Brand */}
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-lg flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                                <span className="text-white font-bold text-lg">O</span>
                            </div>
                            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)]">
                                OptiFlow
                            </span>
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-6">
                            {user ? (
                                <>
                                    <NavLink href="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
                                    <NavLink href="/dashboard/whiteboards" icon={LayoutDashboard}>Flows</NavLink>
                                </>
                            ) : (
                                <>
                                    <Link href="/features" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Features</Link>
                                    <Link href="/pricing" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Pricing</Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-4">
                        {mounted && (
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"
                            >
                                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                            </button>
                        )}

                        <div className="hidden md:flex items-center gap-3">
                            {user ? (
                                <>
                                    <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-[var(--text-secondary)] bg-[var(--bg-tertiary)] rounded-full">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] flex items-center justify-center text-white text-xs font-bold">
                                            {user.email?.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="truncate max-w-[100px]">{user.user_metadata?.full_name || user.email}</span>
                                    </div>
                                    <button onClick={handleLogout} className="text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors">
                                        <LogOut size={20} />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                                        Sign in
                                    </Link>
                                    <Link href="/register" className="btn-primary text-sm flex items-center gap-1 group">
                                        Get Started
                                        <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[var(--text-primary)]">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pt-4 pb-2 space-y-2 border-t border-[var(--border-default)] mt-4">
                        {user ? (
                            <>
                                <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-[var(--bg-hover)]">Dashboard</Link>
                                <button onClick={handleLogout} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--accent-red)]">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link href="/features" className="block px-4 py-2 rounded-lg hover:bg-[var(--bg-hover)]">Features</Link>
                                <Link href="/login" className="block px-4 py-2 rounded-lg hover:bg-[var(--bg-hover)]">Sign in</Link>
                                <Link href="/register" className="block px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white font-medium">Get Started</Link>
                            </>
                        )}
                    </div>
                )}
            </nav>
        </header>
    )
}
