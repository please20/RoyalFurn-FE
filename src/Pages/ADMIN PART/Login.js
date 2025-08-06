import { useState } from 'react';
import { CssVarsProvider } from '@mui/joy/styles';
import Sheet from '@mui/joy/Sheet';
import Typography from '@mui/joy/Typography';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../API/firebase'; 

const adminEmail = 'admin@gmail.com';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email !== adminEmail) {
      setError("Access denied. Not authorized.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      Cookies.set('mycookie', JSON.stringify({
        email: email,
        isloggedin: true,
        Role: 'Admin',
      }), { expires: 1 });

      navigate('/adminvideo', { replace: true });

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className='fixed z-50 bg-white top-0 left-0 bottom-0 w-[100%]'>
      <CssVarsProvider>
        <main style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
          <Sheet
            sx={{
              width: 400,
              mx: 'auto',
              my: 4,
              py: 3,
              px: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              borderRadius: 'sm',
              boxShadow: 'md',
            }}
            variant="outlined"
          >
            <div>
              <Typography level="h2" component="h1" textAlign="center">
                <b>Royal Furnitures</b>
              </Typography>
              <Typography level="h4" component="h2" textAlign="center">
                <b>Welcome!</b>
              </Typography>
              <Typography level="body-sm">Sign in to continue.</Typography>
              {error && (
                <Typography level="body-sm" style={{ color: "red" }}>
                  {error}
                </Typography>
              )}
            </div>

            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={email}
                placeholder="admin@gmail.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Password</FormLabel>
              <Input
                name="password"
                type="password"
                value={password}
                placeholder="password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormControl>

            <Button onClick={handleLogin} sx={{ mt: 1 }}>
              Log in
            </Button>
          </Sheet>
        </main>
      </CssVarsProvider>
    </div>
  );
}