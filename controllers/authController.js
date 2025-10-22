const registrarUsuario = async (req, res) => {
  const { nombre, correo, contraseña, rol, especialidad, nro_registro, telefono_medico, fecha_nacimiento, direccion, grupo_sanguineo } = req.body;
 
  try {
    const pool = await poolPromise;
 
    // 1. Insertar en Usuarios
    const insertUsuario = await pool.request()
      .input('nombre', sql.VarChar, nombre)
      .input('correo', sql.VarChar, correo)
      .input('contraseña', sql.VarChar, contraseña)
      .query(`INSERT INTO Usuarios (nombre, correo, contraseña) OUTPUT INSERTED.id_usuario VALUES (@nombre, @correo, @contraseña)`);
 
    const id_usuario = insertUsuario.recordset[0].id_usuario;
 
    // 2. Obtener el id del rol desde la tabla Roles
    const rolQuery = await pool.request()
      .input('nombre_rol', sql.VarChar, rol)
      .query('SELECT id_rol FROM Roles WHERE nombre = @nombre_rol');
 
    const id_rol = rolQuery.recordset[0].id_rol;
 
    // 3. Insertar en Usuarios_Roles
    await pool.request()
      .input('id_usuario', sql.Int, id_usuario)
      .input('id_rol', sql.Int, id_rol)
      .query('INSERT INTO Usuarios_Roles (id_usuario, id_rol) VALUES (@id_usuario, @id_rol)');
 
    // 4. Insertar en tabla específica según el rol
    if (rol === 'paciente') {
      await pool.request()
        .input('id_usuario', sql.Int, id_usuario)
        .input('fecha_nacimiento', sql.Date, fecha_nacimiento)
        .input('direccion', sql.VarChar, direccion)
        .input('grupo_sanguineo', sql.VarChar, grupo_sanguineo)
        .query(`INSERT INTO Pacientes (id_usuario, fecha_nacimiento, direccion, grupo_sanguineo)
                VALUES (@id_usuario, @fecha_nacimiento, @direccion, @grupo_sanguineo)`);
    } else if (rol === 'médico') {
      await pool.request()
        .input('id_usuario', sql.Int, id_usuario)
        .input('especialidad', sql.VarChar, especialidad)
        .input('nro_registro', sql.VarChar, nro_registro)
        .input('telefono', sql.VarChar, telefono_medico)
        .query(`INSERT INTO Medicos (id_usuario, especialidad, nro_registro, telefono)
                VALUES (@id_usuario, @especialidad, @nro_registro, @telefono)`);
    }
 
    res.status(201).json({ message: '✅ Usuario registrado correctamente' });
 
  } catch (err) {
    console.error('❌ Error al registrar usuario:', err);
    res.status(500).json({ message: 'Error al registrar el usuario' });
  }
};