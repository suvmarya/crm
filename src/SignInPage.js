// SignInPage.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SignInPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.location.href = 'http://localhost:3000/signin';
  }, [navigate]);

  return (
    <div>
      {/* You can add a loading indicator or other UI elements here */}
      <p>Redirecting to Sign In...</p>
    </div>
  );
};

export default SignInPage;
