const { body, validationResult } = require('express-validator');

// Middleware para revisar errores
const validarResultados = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// En ruta POST (Crear)
router.post('/', [
    // Reglas de validación
    body('titulo').notEmpty().withMessage('El título es obligatorio'),
    body('duracion').isNumeric().withMessage('La duración debe ser un número'),
    body('fechaLanzamiento').isDate().withMessage('Formato de fecha inválido'),
    body('audiencia').isNumeric().withMessage('La audiencia debe ser un número'),
    validarResultados // Si pasa las reglas, ejecuta esto; si no, devuelve error 400
], cancionController.crearCancion);
