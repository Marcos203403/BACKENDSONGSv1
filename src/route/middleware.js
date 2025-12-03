// src/route/middleware.js
const { body, param, validationResult } = require('express-validator');

// Middleware genérico para devolver errores al frontend
const validarResultados = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // El frontend espera { errors: [ { msg, param, ... }, ... ] }
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Reglas para validar el id en rutas /songs/:id
const reglasIdCancion = [
  param('id')
    .isInt({ gt: 0 }).withMessage('El id debe ser un número entero positivo'),
  validarResultados
];

// Reglas para crear canción (POST /songs)
const reglasCrearCancion = [
  body('titulo')
    .trim()
    .notEmpty().withMessage('El título es obligatorio')
    .isLength({ min: 3 }).withMessage('El título debe tener al menos 3 caracteres'),
  body('artista')
    .trim()
    .notEmpty().withMessage('El artista es obligatorio'),
  body('duracion')
    .isNumeric().withMessage('La duración debe ser un número')
    .custom(v => Number(v) > 0).withMessage('La duración debe ser mayor que 0'),
  body('precio')
    .isNumeric().withMessage('El precio debe ser un número')
    .custom(v => Number(v) >= 0).withMessage('El precio no puede ser negativo'),
  body('fechaLanzamiento')
    .isISO8601().withMessage('Formato de fecha inválido'),
  body('disponible')
    .optional()
    .isBoolean().withMessage('Disponible debe ser booleano'),
  validarResultados
];

// Reglas para actualizar canción (PUT /songs/:id)
const reglasActualizarCancion = [
  body('titulo')
    .optional()
    .trim()
    .isLength({ min: 3 }).withMessage('El título debe tener al menos 3 caracteres'),
  body('artista')
    .optional()
    .trim()
    .notEmpty().withMessage('El artista es obligatorio'),
  body('duracion')
    .optional()
    .isNumeric().withMessage('La duración debe ser un número')
    .custom(v => Number(v) > 0).withMessage('La duración debe ser mayor que 0'),
  body('precio')
    .optional()
    .isNumeric().withMessage('El precio debe ser un número')
    .custom(v => Number(v) >= 0).withMessage('El precio no puede ser negativo'),
  body('fechaLanzamiento')
    .optional()
    .isISO8601().withMessage('Formato de fecha inválido'),
  body('disponible')
    .optional()
    .isBoolean().withMessage('Disponible debe ser booleano'),
  validarResultados
];

module.exports = {
  reglasIdCancion,
  reglasCrearCancion,
  reglasActualizarCancion
};
