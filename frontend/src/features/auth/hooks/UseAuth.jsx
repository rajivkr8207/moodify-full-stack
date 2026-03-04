import { useContext } from 'react'
import { AuthContext } from '../auth.context'
import { loginUser, registerUser } from '../services/auth.api';

const UseAuth = () => {
    const context = useContext(AuthContext)
    const { User, setUser} = context;
    const handleRegister = async (data) => {
        try {
            const res = await registerUser(data);
            console.log(res);
            alert("User Registered Successfully");
        } catch (error) {
            console.log(error.response?.data);
        }
    };

    const handleLogin = async (data) => {
    try {
      const res = await loginUser(data);
      console.log(res);
      alert("Login Successful");
    } catch (error) {
      console.log(error.response?.data);
    }
  };
    return {handleRegister, handleLogin}
}

export default UseAuth