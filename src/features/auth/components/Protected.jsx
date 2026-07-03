import {useAuth} from "../hooks/useAuth";
import { Navigate } from "react-router";

import React from 'react'
import LoadingScreen from '../../../components/LoadingScreen';

const Protected = ({children}) => {
    const {loading, user} = useAuth();

    if(loading) {
        return <LoadingScreen title='Checking your session' message='We are confirming your account details and preparing the app.' />
    }

    if(!user) {
        return <Navigate to={"/login"} />;
    }

  return children;
}

export default Protected