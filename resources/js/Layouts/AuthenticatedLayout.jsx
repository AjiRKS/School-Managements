import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { School, BarChart3, Users, GraduationCap, FileText } from 'lucide-react';

export default function AuthenticatedLayout({ header, children }) {
    const { auth, ziggy } = usePage().props;
    const user = auth?.user || { name: 'User', email: 'user@email.com' };
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    // Helper function untuk route yang aman
    const getRoute = (name) => {
        try {
            return route(name);
        } catch (e) {
            return '#';
        }
    };

    const isCurrentRoute = (pattern) => {
        try {
            return route().current(pattern);
        } catch (e) {
            return false;
        }
    };

    const navigation = [
        { 
            name: 'Dashboard', 
            href: getRoute('dashboard'), 
            icon: BarChart3,
            current: isCurrentRoute('dashboard')
        },
        { 
            name: 'Kelas', 
            href: getRoute('kelas.index'), 
            icon: School,
            current: isCurrentRoute('kelas.*')
        },
        { 
            name: 'Siswa', 
            href: getRoute('siswa.index'), 
            icon: Users,
            current: isCurrentRoute('siswa.*')
        },
        { 
            name: 'Guru', 
            href: getRoute('guru.index'), 
            icon: GraduationCap,
            current: isCurrentRoute('guru.*')
        },
        { 
            name: 'Laporan', 
            href: getRoute('laporan.index'), 
            icon: FileText,
            current: isCurrentRoute('laporan.*')
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo & Title */}
                        <div className="flex items-center gap-3">
                            <School className="text-blue-600" size={32} />
                            <h1 className="text-xl font-bold text-gray-800 hidden sm:block">
                                Sistem Manajemen Sekolah
                            </h1>
                        </div>

                        {/* Desktop User Dropdown */}
                        <div className="hidden sm:flex sm:items-center">
                            <div className="relative">
                                <button
                                    onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition duration-150 ease-in-out hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <span className="mr-2">{user.name}</span>
                                    <svg
                                        className={`h-4 w-4 transition-transform ${showingNavigationDropdown ? 'rotate-180' : ''}`}
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>

                                {/* Dropdown Menu */}
                                {showingNavigationDropdown && (
                                    <div className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                                        <Link
                                            href={getRoute('profile.edit')}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Profile
                                        </Link>
                                        <Link
                                            href={getRoute('logout')}
                                            method="post"
                                            as="button"
                                            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Log Out
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 transition duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-500 focus:bg-gray-100 focus:text-gray-500 focus:outline-none"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <nav className="bg-white border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Desktop Navigation */}
                    <div className="hidden sm:flex sm:gap-8">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-2 border-b-2 px-2 py-4 text-sm font-medium transition ${
                                        item.current
                                            ? 'border-blue-600 text-blue-600'
                                            : 'border-transparent text-gray-600 hover:border-gray-300 hover:text-gray-800'
                                    }`}
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Navigation */}
                    <div className={`${showingNavigationDropdown ? 'block' : 'hidden'} sm:hidden`}>
                        <div className="space-y-1 pb-3 pt-2">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center gap-3 border-l-4 py-2 pl-3 pr-4 text-base font-medium transition ${
                                            item.current
                                                ? 'border-blue-600 bg-blue-50 text-blue-600'
                                                : 'border-transparent text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800'
                                        }`}
                                    >
                                        <Icon size={20} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Mobile User Menu */}
                        <div className="border-t border-gray-200 pb-3 pt-4">
                            <div className="px-4">
                                <div className="text-base font-medium text-gray-800">{user.name}</div>
                                <div className="text-sm font-medium text-gray-500">{user.email}</div>
                            </div>
                            <div className="mt-3 space-y-1">
                                <Link
                                    href={getRoute('profile.edit')}
                                    className="block border-l-4 border-transparent py-2 pl-3 pr-4 text-base font-medium text-gray-600 transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800"
                                >
                                    Profile
                                </Link>
                                <Link
                                    href={getRoute('logout')}
                                    method="post"
                                    as="button"
                                    className="block w-full border-l-4 border-transparent py-2 pl-3 pr-4 text-left text-base font-medium text-gray-600 transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800"
                                >
                                    Log Out
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Page Header */}
            {header && (
                <div className="bg-white shadow">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}