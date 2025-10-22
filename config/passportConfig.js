const passport = require('passport');

const GoogleStrategy = require('passport-google-oauth20').Strategy;

const { sql, poolPromise } = require('./db');
 
passport.use(new GoogleStrategy({

  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL
},

async (accessToken, refreshToken, profile, done) => {

  try {

    const email = profile.emails[0].value;
    const nombre=profile.displayName;
    const foto=profile.photos[0].value;

    const pool = await poolPromise;
    const request = pool.request();
    
    const result = await request
      .input('correo', sql.VarChar, email)
      .query('SELECT * FROM Usuarios WHERE correo = @correo');

    if (result.recordset.length === 0) {
        // Si no existe, insertamos el nuevo usuario
        const insertRequest = pool.request();
        await insertRequest
          .input('nombre', sql.VarChar, nombre)
          .input('correo', sql.VarChar, email)
          .input('foto_perfil', sql.VarChar, foto)
          .input('rol', sql.VarChar, 'cliente') // o el rol predeterminado que quieras
          .query(`INSERT INTO Usuarios (nombre, correo, foto_perfil, rol) 
                  VALUES (@nombre, @correo, @foto_perfil, @rol)`);
 
        const newUserResult = await pool.request()
          .input('correo', sql.VarChar, email)
          .query('SELECT * FROM Usuarios WHERE correo = @correo');
 
        return done(null, newUserResult.recordset[0]);
      }
 
    return done(null, result.recordset[0]);

  } catch (error) {

    console.error('❌ Error en la estrategia de Google:', error);

    return done(error, null);

  }

}));
 
passport.serializeUser((user, done) => {
  done(null, user.id_usuario);
});
 
passport.deserializeUser(async (id, done) => {
  try {

    const pool = await poolPromise;
    const request = pool.request();
    const result = await request

      .input('id', sql.Int, id)
      .query('SELECT * FROM Usuarios WHERE id_usuario = @id');
    done(null, result.recordset[0]);

  } catch (error) {

    console.error('❌ Error al deserializar:', error);

    done(error, null);

  }

});

 