import { useContext, useState, useEffect, createContext } from 'react';
import axios from 'axios';
import { authDateContext } from './AuthContext';

export const userDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const { serverUrl } = useContext(authDateContext);

  const getCurrentUser = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/getgetCurrentUser`,  
        { withCredentials: true }      
      );
      setUserData(result.data);
      console.log(result.data);
    } catch (error) {
      setUserData(null);
      console.error(error);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  return (
    <userDataContext.Provider value={{ userData, setUserData, getCurrentUser }}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
