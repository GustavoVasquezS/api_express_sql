# API Express: Conductores y Automóviles

API REST hecha con Node.js + Express. Los datos de `actividad2.sql` están
copiados como variables en memoria dentro de [app.js](app.js) (no se conecta
a una base de datos real).

## Cómo correr el servidor

1. Instalar dependencias:
   ```
   npm install
   ```
2. Iniciar el servidor:
   ```
   node app.js
   ```
   Por defecto queda en `http://localhost:3000`. Para usar otro puerto:
   ```
   PORT=4000 node app.js
   ```

## Cómo correr el cliente (frontend)

El frontend (`public/index.html`, `public/styles.css`, `public/script.js`) es
servido automáticamente por el mismo Express. Con el servidor corriendo,
solo abre en el navegador:

```
http://localhost:3000
```

No hace falta un servidor aparte ni configurar CORS, porque frontend y
API comparten el mismo origen (mismo puerto).

## Endpoints disponibles

- `GET /conductores` — lista todos los conductores.
  ![Evidencia GET /conductores](evidencias/get_conductores.png)
- `GET /automoviles` — lista todos los automóviles.
  ![Evidencia GET /automoviles](evidencias/get_automoviles.png)
- `GET /conductoressinauto?edad=<numero>` — conductores menores de `<numero>`
  años que no tienen automóvil.
  ![Evidencia GET /conductoressinauto](evidencias/get_conductores_sin_auto.png)
- `GET /solitos` — conductores sin automóvil y automóviles sin conductor.
  ![Evidencia GET /solitos](evidencias/get_solitos.png)
- `GET /auto?patente=<string>` — automóvil con esa patente + su conductor.
  ![Evidencia GET /auto?patente](evidencias/get_auto_patente.png)
- `GET /auto?iniciopatente=<letra>` — automóviles cuya patente empieza con
  `<letra>` + su conductor.
  ![Evidencia GET /auto?iniciopatente](evidencias/get_auto_inicio_patente.png)

Todos responden en JSON. Se usa 200 cuando hay resultados, 404 cuando
una búsqueda puntual no encuentra nada, y 400 cuando falta un parámetro
requerido.
