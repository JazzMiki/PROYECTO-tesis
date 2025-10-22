import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import './RegisterPage.css';
 
function RegisterPage() {
  const [formData, setFormData] = useState({
 
    nombre: '',
    correo: '',
    contrasena: '',
    ci: '',
    rol: '',
    fecha_nacimiento: '',
    direccion: '',
    grupo_sanguineo: '',
    especialidad: '',
    nro_registro: '',
    telefono_medico: '',
  });
 
  const [formularioRol, setFormularioRol] = useState(null);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
 
    if (name === 'rol') {
      if (value === '1') {
        setFormularioRol('paciente');
      } else if (value === '2') {
        setFormularioRol('medico');
      } else {
        setFormularioRol(null);
      }
    }
 
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    try {
 
      const response = await fetch('http://localhost:5000/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
           
        },
 
        body: JSON.stringify(formData)
      });
 
      const data = await response.json();
     
         if (formData.rol === '1') {
          window.location.href = '/paciente';
        } else if (formData.rol === '2') {
            window.location.href = '/medico';
        } else if (formData.rol === '3') {
            window.location.href = '/admin';
        }
 
     if (response.ok) {
  alert('✅ Usuario registrado correctamente');
 
  // Redirigir según el rol
  if (formData.rol === '1') {
    window.location.href = '/paciente';
  } else if (formData.rol === '2') {
    window.location.href = '/medico';
  } else if (formData.rol === '3') {
    window.location.href = '/admin';
  }
 
} else {
  alert('❌ Error en el registro: ' + (data.error || data.message));
}
    } catch (error) {
      console.error('❌ Error al enviar datos:', error);
    }
 
  };
 
  return (
<div className="register-background">
<div className="register-card">
<h2 className="register-title">Registro de Usuario</h2>
<Form onSubmit={handleSubmit}>
<Form.Group className="mb-3" controlId="formNombre">
<Form.Label>Nombre completo</Form.Label>
<Form.Control
 
  type="text"
  name="nombre"
  value={formData.nombre}
  onChange={handleChange}
  required
 />
</Form.Group>
 
<Form.Group className="mb-3" controlId="formCorreo">
<Form.Label>Correo electrónico</Form.Label>
<Form.Control
 
 type="email"
 name="correo"
 value={formData.correo}
 onChange={handleChange}
 required
 />
</Form.Group>
 
<Form.Group className="mb-3" controlId="formPassword">
<Form.Label>Contraseña</Form.Label>
<Form.Control
 
 type="password"
 name="contrasena"
 value={formData.contrasena}
 onChange={handleChange}
 required
 />
</Form.Group>
<Form.Group className="mb-3" controlId="formCi">
<Form.Label>CI</Form.Label>
<Form.Control
 
  type="text"
  name="ci"
  value={formData.ci}
  onChange={handleChange}
  required
 />
</Form.Group>
 
 <Form.Group className="mb-3" controlId="formRol">
<Form.Label>Rol</Form.Label>
<Form.Select name="rol" value={formData.rol} onChange={handleChange} required>
<option value="">Selecciona un rol</option>
<option value="1">Paciente</option>
<option value="2">Médico</option>
<option value="3">Administrador</option>
</Form.Select>
</Form.Group>
 
  {formularioRol === 'medico' && (
<>
<Form.Group className="mb-3" controlId="formEspecialidad">
<Form.Label>Especialidad</Form.Label>
<Form.Control
 
type="text"
name="especialidad"
value={formData.especialidad}
onChange={handleChange}
required
  />
</Form.Group>
<Form.Group className="mb-3" controlId="formRegistro">
<Form.Label>Número de Registro Médico</Form.Label>
<Form.Control
 
 type="text"
  name="nro_registro"
  value={formData.nro_registro}
  onChange={handleChange}
  required
 
  />
</Form.Group>
<Form.Group className="mb-3" controlId="formTelefonoMedico">
<Form.Label>Teléfono</Form.Label>
<Form.Control
 
type="text"
name="telefono_medico"
value={formData.telefono_medico}
onChange={handleChange}
required
 
/>
</Form.Group>
</>
   )}
 
 {formularioRol === 'paciente' && (
<>
<Form.Group className="mb-3" controlId="formNacimiento">
<Form.Label>Fecha de Nacimiento</Form.Label>
<Form.Control
 
  type="date"
  name="fecha_nacimiento"
  value={formData.fecha_nacimiento}
  onChange={handleChange}
  required
 />
</Form.Group>
<Form.Group className="mb-3" controlId="formDireccion">
<Form.Label>Dirección</Form.Label>
<Form.Control
 
 type="text"
 name="direccion"
 value={formData.direccion}
 onChange={handleChange}
 required
   />
</Form.Group>
<Form.Group className="mb-3" controlId="formSangre">
<Form.Label>Grupo Sanguíneo</Form.Label>
<Form.Control
type="text"
name="grupo_sanguineo"
value={formData.grupo_sanguineo}
onChange={handleChange}
required
 />
</Form.Group>
</>
 
 )}
 
 <Button variant="success" type="submit" className="w-100">
  Registrarse
</Button>
</Form>
</div>
</div>
 
  );
 
}
 
export default RegisterPage;
 
 
 