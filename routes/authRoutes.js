const express = require('express');

const router = express.Router();

const { sql, poolPromise } = require('../config/db');

const bcrypt = require('bcrypt');
 
// Ruta POST para registrar usuario

router.post('/register', async (req, res) => {

  const {

    nombre, correo, contrasena, ci, rol,

    fecha_nacimiento, direccion, grupo_sanguineo,

    especialidad, numero_registro, telefono,

    nro_registro, telefono_medico

  } = req.body;
 
  const hashedPassword = await bcrypt.hash(contrasena, 10);

  console.log('CI recibido', ci);
 
  if (!nombre || !correo || !contrasena || !rol) {

    return res.status(400).json({ error: 'Faltan campos obligatorios' });

  }
 
  try {

    const pool = await poolPromise;
 
    const check = await pool.request()

      .input('correo', sql.VarChar, correo)

      .query('SELECT * FROM Usuarios WHERE correo = @correo');
 
    if (check.recordset.length > 0) {

      return res.status(400).json({ error: 'El correo ya está registrado' });

    }
 
    const result = await pool.request()

      .input('nombre', sql.VarChar, nombre)

      .input('correo', sql.VarChar, correo)

      .input('contrasena', sql.VarChar, hashedPassword)

      .input('ci', sql.VarChar, ci)

      .query(`

        INSERT INTO Usuarios (nombre, correo, contrasena, ci, fecha_registro)

        OUTPUT INSERTED.id_usuario

        VALUES (@nombre, @correo, @contrasena, @ci, GETDATE())

      `);
 
    const idUsuario = result.recordset[0].id_usuario;
 
    await pool.request()

      .input('id_usuario', sql.Int, idUsuario)

      .input('id_rol', sql.Int, rol)

      .query('INSERT INTO Usuarios_Roles (id_usuario, id_rol) VALUES (@id_usuario, @id_rol)');
 
    if (rol === '1') {

      const checkPaciente = await pool.request()

        .input('id_usuario', sql.Int, idUsuario)

        .query('SELECT * FROM Pacientes WHERE id_usuario = @id_usuario');
 
      if (checkPaciente.recordset.length === 0) {

        await pool.request()

          .input('id_usuario', sql.Int, idUsuario)

          .input('fecha_nacimiento', sql.Date, fecha_nacimiento)

          .input('direccion', sql.VarChar, direccion)

          .input('grupo_sanguineo', sql.VarChar, grupo_sanguineo)

          .query(`INSERT INTO Pacientes (id_usuario, fecha_nacimiento, direccion, grupo_sanguineo)

                  VALUES (@id_usuario, @fecha_nacimiento, @direccion, @grupo_sanguineo)`);

      }

    } else if (rol === '2') {

      await pool.request()

        .input('id_usuario', sql.Int, idUsuario)

        .input('especialidad', sql.VarChar, especialidad)

        .input('nro_matricula', sql.VarChar, numero_registro || nro_registro)

        .input('telefono', sql.VarChar, telefono || telefono_medico)

        .query(`INSERT INTO Medicos (id_usuario, especialidad, nro_matricula, telefono)

                VALUES (@id_usuario, @especialidad, @nro_matricula, @telefono)`);

    }
 
    res.json({ message: 'Usuario registrado correctamente' });

  } catch (error) {

    console.error('❌ Error al registrar usuario:', error);

    res.status(500).json({ error: 'Error interno del servidor' });

  }

});
 
module.exports = router;

 