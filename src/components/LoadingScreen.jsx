import React from 'react'
import './LoadingScreen.css'

const LoadingScreen = ({ title = 'Please wait', message = 'We are working on it right now.' }) => {
    return (
        <main className='loading-screen-shell' role='status' aria-live='polite'>
            <div className='loading-screen-shell__card'>
                <div className='loading-screen-shell__spinner' />
                <h1 className='loading-screen-shell__title'>{title}</h1>
                <p className='loading-screen-shell__message'>{message}</p>
            </div>
        </main>
    )
}

export default LoadingScreen
