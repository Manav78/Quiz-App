import React, { useState, useEffect } from 'react';
import BrainSpark from './assets/components/BrainSpark';
import Auth from './assets/components/Auth';


const App = () => {
  const [userAuthenticated, setUserAuthenticated] = useState(false);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem('user'));
    if (user) {
      setUserAuthenticated(true);
    }
  }, []);

  const logout = () => {
    sessionStorage.removeItem('user');
    setUserAuthenticated(false);
  };

  return (
    <div>
      {userAuthenticated ? (
        <BrainSpark logout={logout} />
      ) : (
        <Auth setUserAuthenticated={setUserAuthenticated} />
      )}
    </div>
  );
};

export default App;
