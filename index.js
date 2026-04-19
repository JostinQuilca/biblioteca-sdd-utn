const express = require("express");
const app = express();
const port = 3000;

// Middleware para que el servidor entienda formato JSON
app.use(express.json());

// --- ENDPOINT: GET /libros ---
app.get("/libros", (req, res) => {
  // Debe cumplir con required: [titulo, isbn, stock]
  res.status(200).json([
    {
      id: 101,
      titulo: "Cien años de soledad",
      isbn: "9788437604947", // Cumple con el regex
      stock: 15, // Minimum 0
    },
    {
      id: 102,
      titulo: "El Quijote",
      isbn: "9788415104245",
      stock: 5,
    },
  ]);
});

// --- ENDPOINT: POST /libros ---
app.post("/libros", (req, res) => {
  const nuevoLibro = req.body;
  // En la vida real aquí guardaríamos en base de datos
  // Retornamos 201 Created según el contrato
  res.status(201).json({ mensaje: "Libro creado exitosamente" });
});

// --- ENDPOINT: GET /autores ---
app.get("/autores", (req, res) => {
  res.status(200).json([
    {
      id: 1,
      nombre: "Gabriel García Márquez", // Requerido
      nacionalidad: "Colombiana",
    },
  ]);
});

// --- ENDPOINT: POST /prestamos ---
app.post("/prestamos", (req, res) => {
  const nuevoPrestamo = req.body;
  // Retornamos 201 Created según el contrato
  res.status(201).json({ mensaje: "Préstamo registrado" });
});

// Levantar el servidor
app.listen(port, () => {
  console.log(
    `Servidor SDD de Biblioteca corriendo en http://localhost:${port}`,
  );
});
