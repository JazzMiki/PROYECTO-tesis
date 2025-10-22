import React from 'react';
import { Form, Button } from 'react-bootstrap';
import './LoginPage.css';
import {Link} from 'react-router-dom';
 
function LoginPage() {
  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };
 
return (
<div className="app-background">
<div className="login-card">
<h2 className="login-title">Bienvenido al <br /> Laboratorio Clínico</h2>
<Form>
<Form.Group className="mb-3" controlId="formEmail">
<Form.Label>Correo electrónico</Form.Label>
<Form.Control type="email" placeholder="ejemplo@correo.com" />
</Form.Group>
 
        <Form.Group className="mb-3" controlId="formPassword">
<Form.Label>Contraseña</Form.Label>
<Form.Control type="password" placeholder="********" />
</Form.Group>
 
        <Button variant="primary" type="submit" className="w-100 mb-3">
          Iniciar sesión
</Button>

<p style={{ textAlign: 'center', marginTop: '1rem' }}>
  ¿No tienes cuenta? <a href="/register">Crea una aquí</a>
</p>
 
        <div className="text-center text-muted my-2">— o —</div>
 
        <button type="button" className="google-btn" onClick={handleLogin}>
<img src="https://developers.google.com/identity/images/g-logo.png" alt="Google logo" />
          Iniciar sesión con Google
</button>
 
        <div className="mt-3">
<a href="#" style={{ fontSize: '0.9rem' }}>
            ¿Olvidaste tu contraseña? <strong>Recupérala aquí</strong>
</a>
</div>
</Form>
</div>
</div>
);
}
export default LoginPage;