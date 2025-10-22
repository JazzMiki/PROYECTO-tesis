import React, { useEffect, useState } from 'react';
import './Perfil.css';

function Perfil() {

  const [usuario, setUsuario] = useState({
    nombre: '',
    correo: '',
    rol: '',
    foto: ''
  });
 
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUsuario({
      nombre: params.get('nombre'),
      correo: params.get('correo'),
      rol: params.get('rol'),
      foto: params.get('foto') // ✅ Aquí obtenemos la foto
    });

  }, []);
 
 return (
  <div className="perfil-container">
    <div className="perfil-card">
      <img src={usuario.foto} alt="Foto de perfil" className="foto-perfil" />
      <h2>Bienvenido, {usuario.nombre}</h2>
      <p><strong>Correo:</strong> {usuario.correo}</p>
      <p><strong>Rol:</strong> {usuario.rol}</p>
    </div>
  </div>
 );

}
 
export default Perfil;

 