import React from 'react'
import '../auth.form.scss';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';
import LoadingScreen from '../../../components/LoadingScreen';import Logo from '../../../components/Logo'
const Login = () => {
    const {loading, handleLogin} = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();
        await handleLogin({ email, password });
        navigate('/');
    }

    if (loading) {
        return <LoadingScreen title='Signing you in' message='Please wait while we verify your credentials and open your dashboard.' />
    }

  return (
    <main>
        <div className="form-container">
            <Logo />
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                    onChange={(e)=>{setEmail(e.target.value)}}
                     type="email" id='email' name='email' placeholder='Enter email address' />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                    onChange={(e)=>{setPassword(e.target.value)}}
                    type="password" id='password' name='password' placeholder='Enter password' />
                </div>
                <button type='submit' className='button primary-button'>Login</button>
            </form>
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
    </main>
  )
}

export default Login