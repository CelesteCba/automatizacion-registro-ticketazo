describe('Registro Usuario', () => {
  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/auth/registerUser')
  })
  it('Caso Feliz: Registro de usuario', () => {
    //Completar el campo Nombre
    cy.get('[data-cy="input-nombres"]').type("Cecilia")
    //Completar el campo Apellido
    cy.get('[data-cy="input-apellido"]').type("Rodriguez")
    //Completar el campo Télefono
    cy.get('[data-cy="input-telefono"]').type("3515896132")
    //Completar el campo DNI
    cy.get('[data-cy="input-dni"]').type("35956296")
    //Comopletar el campo Provincia
    cy.get('[data-cy="select-provincia"]').type('Cordoba{enter}')
    //Completar el campo Localidad
    cy.get('[data-cy="select-localidad"]').type('Cordoba{enter}')
    //Completar el campo Fecha de Nacimiento
    cy.contains("dd").type('10')
    cy.contains("mm").type('05')
    cy.contains("aaaa").type('1991')
    //Completar el campo Mail
    cy.get('[data-cy="input-email"]').type("ceciliarodriguez25@gmail.com")
    //Completar el campo Confirmar Mail
    cy.get('[data-cy="input-confirmar-email"]').type("ceciliarodriguez25@gmail.com")
    // Completar el campo contraseña
    cy.get('[data-cy="input-password"]').type("Pass#12345")
    // Completar el campo Confirmación de contraseña
    cy.get('[data-cy="input-repetir-password"]').type("Pass#12345")
    //Click botón Registrarse
    cy.get('[data-cy="btn-registrarse"]').click()
    //Verificar mensaje de exito
    cy.on('window:alert', (message) => {
      expect(message).to.contain('Usuario registrado con éxito. Por favor, verifica tu correo electrónico para activar tu cuenta.');
    });
    //Verificamos que nos dirige a pestaña de Login
    cy.url().should('include', '/auth/login');

    it('Caso Negativo: Intentar registrar usuario ya registrado con ese correo electrónico', () => {
      //Completar el campo Nombre
      cy.get('[data-cy="input-nombres"]').type("Maria Celeste")
      //Completar el campo Apellido
      cy.get('[data-cy="input-apellido"]').type("Cordoba")
      //Completar el campo Télefono
      cy.get('[data-cy="input-telefono"]').type("3515896152")
      //Completar el campo DNI
      cy.get('[data-cy="input-dni"]').type("35963258")
      //Comopletar el campo Provincia
      cy.get('[data-cy="select-provincia"]').type('Cordoba{enter}')
      //Completar el campo Localidad
      cy.get('[data-cy="select-localidad"]').type('Cordoba{enter}')
      //Completar el campo Fecha de Nacimiento
      cy.contains("dd").type('01')
      cy.contains("mm").type('01')
      cy.contains("aaaa").type('1991')
      //Completar el campo Mail
      cy.get('[data-cy="input-email"]').type("celestecordoba@gmail.com")
      //Completar el campo Confirmar Mail
      cy.get('[data-cy="input-confirmar-email"]').type("celestecordoba@gmail.com")
      // Completar el campo contraseña
      cy.get('[data-cy="input-password"]').type("Pass#1234")
      // Completar el campo Confirmación de contraseña
      cy.get('[data-cy="input-repetir-password"]').type("Pass#1234")
      //Click botón Registrarse
      cy.get('[data-cy="btn-registrarse"]').click()
      //Verificar mensaje de error ya existe un usuario registrado con ese correo electrónico
      cy.get('[data-cy="error-message"]').should('contain', 'Ya existe un usuario registrado con ese correo electrónico')
    })

    it('Caso Negativo: Intentar registrar usuario con correos diferentes ', () => {
      //Completar el campo Nombre
      cy.get('[data-cy="input-nombres"]').type("Lucas")
      //Completar el campo Apellido
      cy.get('[data-cy="input-apellido"]').type("Cordoba")
      //Completar el campo Télefono
      cy.get('[data-cy="input-telefono"]').type("3515896155")
      //Completar el campo DNI
      cy.get('[data-cy="input-dni"]').type("35963250")
      //Comopletar el campo Provincia
      cy.get('[data-cy="select-provincia"]').type('Cordoba{enter}')
      //Completar el campo Localidad
      cy.get('[data-cy="select-localidad"]').type('Cordoba{enter}')
      //Completar el campo Fecha de Nacimiento
      cy.contains("dd").type('12')
      cy.contains("mm").type('05')
      cy.contains("aaaa").type('1992')
      //Completar el campo Mail
      cy.get('[data-cy="input-email"]').type("lucascordoba@gmail.com")
      //Completar el campo Confirmar Mail
      cy.get('[data-cy="input-confirmar-email"]').type("lucascordoba25@gmail.com")
      // Completar el campo contraseña
      cy.get('[data-cy="input-password"]').type("Pass#1234")
      // Completar el campo Confirmación de contraseña
      cy.get('[data-cy="input-repetir-password"]').type("Pass#1234")
      //Click botón Registrarse
      cy.get('[data-cy="btn-registrarse"]').click()
      //Verificar mensaje de error correos electrónicos no coinciden
      cy.get('[data-cy="error-message"]').should('contain', 'Los correos electrónicos no coinciden')
    })

    it('Caso Negativo: Intentar registrar usuario con contraseñas diferentes ', () => {
      //Completar el campo Nombre
      cy.get('[data-cy="input-nombres"]').type("Lucas")
      //Completar el campo Apellido
      cy.get('[data-cy="input-apellido"]').type("Cordoba")
      //Completar el campo Télefono
      cy.get('[data-cy="input-telefono"]').type("3515896155")
      //Completar el campo DNI
      cy.get('[data-cy="input-dni"]').type("35963250")
      //Comopletar el campo Provincia
      cy.get('[data-cy="select-provincia"]').type('Cordoba{enter}')
      //Completar el campo Localidad
      cy.get('[data-cy="select-localidad"]').type('Cordoba{enter}')
      //Completar el campo Fecha de Nacimiento
      cy.contains("dd").type('25')
      cy.contains("mm").type('02')
      cy.contains("aaaa").type('1991')
      //Completar el campo Mail
      cy.get('[data-cy="input-email"]').type("julietacordoba@gmail.com")
      //Completar el campo Confirmar Mail
      cy.get('[data-cy="input-confirmar-email"]').type("julietacordoba@gmail.com")
      // Completar el campo contraseña
      cy.get('[data-cy="input-password"]').type("Pass#1234")
      // Completar el campo Confirmación de contraseña
      cy.get('[data-cy="input-repetir-password"]').type("Pass#12345")
      //Click botón Registrarse
      cy.get('[data-cy="btn-registrarse"]').click()
      //Verificar mensaje de error correos electrónicos no coinciden
      cy.get('[data-cy="error-message"]').should('contain', 'Las contraseñas no coinciden')
    })
    it('Caso Negativo: Intentar registrar un usuario con un DNI de un usuario ya registrado ', () => {
      //Completar el campo Nombre
      cy.get('[data-cy="input-nombres"]').type("Julieta")
      //Completar el campo Apellido
      cy.get('[data-cy="input-apellido"]').type("Figueroa")
      //Completar el campo Télefono
      cy.get('[data-cy="input-telefono"]').type("3515896155")
      //Completar el campo DNI
      cy.get('[data-cy="input-dni"]').type("35963296")
      //Comopletar el campo Provincia
      cy.get('[data-cy="select-provincia"]').type('Cordoba{enter}')
      //Completar el campo Localidad
      cy.get('[data-cy="select-localidad"]').type('Cordoba{enter}')
      //Completar el campo Fecha de Nacimiento
      cy.contains("dd").type('23')
      cy.contains("mm").type('12')
      cy.contains("aaaa").type('1993')
      //Completar el campo Mail
      cy.get('[data-cy="input-email"]').type("julietafigueroa@gmail.com")
      //Completar el campo Confirmar Mail
      cy.get('[data-cy="input-confirmar-email"]').type("julietafigueroa@gmail.com")
      // Completar el campo contraseña
      cy.get('[data-cy="input-password"]').type("Pass#1234")
      // Completar el campo Confirmación de contraseña
      cy.get('[data-cy="input-repetir-password"]').type("Pass#1234")
      //Click botón Registrarse
      cy.get('[data-cy="btn-registrarse"]').click()
      //Verificar mensaje de error que ya existe usuario registrado con ese DNI
      cy.get('[data-cy="error-message"]').should('contain', 'Ya existe un usuario registrado con ese DNI')
    })
  })
});