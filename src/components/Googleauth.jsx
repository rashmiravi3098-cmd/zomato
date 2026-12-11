import React from 'react'
import { auth, provider } from './FirebaseConfig'
import { signInWithPopup } from 'firebase/auth';

function Googleauth() {

    function handleAuth() {
        signInWithPopup(auth, provider)
            .then((res) => {
                console.log(res.user);
                alert("Login Successful!");
            })
    }

    return (
        <div>
            <h2>Google Authentication</h2>
            <button onClick={handleAuth}>
                Sign in with Google
            </button>
        </div>
    );
}

export default Googleauth