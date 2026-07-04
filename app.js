const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

const conductores = [
  { nombre: "Don Pepe", edad: 55 },
  { nombre: "Pedro", edad: 25 },
  { nombre: "Maria", edad: 33 },
  { nombre: "Francisco", edad: 19 },
  { nombre: "Camilo", edad: 29 },
  { nombre: "Andres", edad: 35 },
  { nombre: "Mario", edad: 48 },
  { nombre: "Felipe", edad: 33 },
];

const automoviles = [
  { marca: "Ford", patente: "HXJH55", nombre_conductor: "Felipe" },
  { marca: "Toyota", patente: "HLSA26", nombre_conductor: "Pedro" },
  { marca: "Mercedes", patente: "JFTS47", nombre_conductor: "Maria" },
  { marca: "Chevrolet", patente: "RTPP97", nombre_conductor: "Francisco" },
  { marca: "Nissan", patente: "SDTR51", nombre_conductor: "Don Pepe" },
  { marca: "Mazda", patente: "RDCS19", nombre_conductor: "Francisco" },
  { marca: "Kia", patente: "KDTZ28", nombre_conductor: "Don Pepe" },
  { marca: "Jeep", patente: "FFDF88", nombre_conductor: "Paulina" },
  { marca: "Suzuki", patente: "DRTS41", nombre_conductor: "Heriberto" },
  { marca: "Honda", patente: "BXVZ67", nombre_conductor: "Manuel" },
];

app.get("/conductores", (req, res) => {
  res.json(conductores);
});

app.get("/automoviles", (req, res) => {
  res.json(automoviles);
});

app.get("/conductoressinauto", (req, res) => {
  const edad = Number(req.query.edad);

  if (req.query.edad === undefined || Number.isNaN(edad)) {
    return res.status(400).json({ error: "Debes indicar un query param 'edad' numérico" });
  }

  const nombresConAuto = automoviles.map((a) => a.nombre_conductor);
  const resultado = conductores.filter(
    (c) => c.edad < edad && !nombresConAuto.includes(c.nombre)
  );

  res.status(200).json(resultado);
});

app.get("/solitos", (req, res) => {
  const nombresConAuto = automoviles.map((a) => a.nombre_conductor);
  const nombresConductores = conductores.map((c) => c.nombre);

  const conductoresSinAuto = conductores.filter((c) => !nombresConAuto.includes(c.nombre));
  const automovilesSinConductor = automoviles.filter(
    (a) => !nombresConductores.includes(a.nombre_conductor)
  );

  res.status(200).json({ conductoresSinAuto, automovilesSinConductor });
});

app.get("/auto", (req, res) => {
  const { patente, iniciopatente } = req.query;

  const conConductor = (auto) => ({
    ...auto,
    conductor: conductores.find((c) => c.nombre === auto.nombre_conductor) || null,
  });

  if (patente) {
    const auto = automoviles.find(
      (a) => a.patente.toLowerCase() === String(patente).toLowerCase()
    );
    if (!auto) {
      return res.status(404).json({ error: `No existe un automóvil con patente ${patente}` });
    }
    return res.status(200).json(conConductor(auto));
  }

  if (iniciopatente) {
    const resultado = automoviles
      .filter((a) => a.patente.toLowerCase().startsWith(String(iniciopatente).toLowerCase()))
      .map(conConductor);

    if (resultado.length === 0) {
      return res
        .status(404)
        .json({ error: `No hay automóviles cuya patente empiece con ${iniciopatente}` });
    }
    return res.status(200).json(resultado);
  }

  return res.status(400).json({ error: "Debes indicar 'patente' o 'iniciopatente' como query param" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
