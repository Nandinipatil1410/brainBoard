import { LogOut, PlusIcon, User } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

const Navbar = () => {
    const { logout, authUser } = useAuthStore();

    return (
        <header className='bg-base-300 border-b border-base-content/10 sticky top-0 z-40 w-full backdrop-blur-lg bg-base-300/80'>
            <div className='mx-auto max-w-6xl p-4'>
                <div className='flex items-center justify-between'>
                    <Link to="/" className='flex items-center gap-2.5 hover:opacity-80 transition-all'>
                        <h1 className='text-3xl font-bold text-primary font-mono tracking-tight'>
                            BrainBoard
                        </h1>
                    </Link>

                    <div className='flex items-center gap-4'>
                        {authUser && (
                            <>
                                <Link to={"/create"} className='btn btn-primary btn-sm md:btn-md'>
                                    <PlusIcon className='size-5' />
                                    <span className="hidden md:inline">New Note</span>
                                </Link>

                                <div className="dropdown dropdown-end">
                                    <label tabIndex={0} className="btn btn-ghost btn-circle avatar placeholder">
                                        <div className="bg-neutral text-neutral-content rounded-full w-10">
                                            <span className="text-xl capitalize">{authUser.email?.[0]}</span>
                                        </div>
                                    </label>
                                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52 border border-base-content/10">
                                        <li className="px-4 py-2 text-xs font-semibold opacity-60 truncate">
                                            {authUser.email}
                                        </li>
                                        <div className="divider my-0"></div>
                                        <li>
                                            <button onClick={logout} className="text-error">
                                                <LogOut className="size-4" />
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar
