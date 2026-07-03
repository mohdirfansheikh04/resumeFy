import React from 'react'
import './Logo.css'

const Logo = () => (
    <div className='app-logo'>
        <span className='app-logo__icon' aria-hidden='true'>
            <svg viewBox='0 0 64 64' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <rect x='10' y='12' width='44' height='40' rx='8' fill='currentColor' opacity='0.16' />
                <rect x='18' y='18' width='28' height='28' rx='4' fill='currentColor' />
                <path d='M24 26H40M24 32H40M24 38H34' stroke='white' strokeWidth='3' strokeLinecap='round' />
            </svg>
        </span>
        <span className='app-logo__name'>resume<span>Fy</span></span>
    </div>
)

export default Logo
