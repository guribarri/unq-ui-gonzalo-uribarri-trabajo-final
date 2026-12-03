# Palabras Encadenadas

Juego de palabras encadenadas hecho en React para el Trabajo Final Integrador de Interfaces de Usuario (UNQ, 2° cuatrimestre 2026).

## Reglas del juego

- La primera palabra puede ser cualquier palabra válida del español.
- Cada palabra nueva tiene que empezar con la última letra de la anterior (por ejemplo: `casa → árbol → luna`).
- No se puede repetir una palabra durante la partida.
- Cada letra de una palabra válida suma 1 punto.
- Cada turno dura **15 segundos**: el contador arranca con la primera palabra y se reinicia con cada palabra válida. Si llega a 0, la partida termina.
- Al terminar, se puede jugar otra partida.

## Tecnologías

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Axios](https://axios-http.com/)
- [Bootstrap](https://getbootstrap.com/) + [Bootstrap Icons](https://icons.getbootstrap.com/)

## Requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20.19 o superior (o 22.12 o superior), con npm

## Instalación

```bash
git clone https://github.com/guribarri/unq-ui-gonzalo-uribarri-trabajo-final.git
cd unq-ui-gonzalo-uribarri-trabajo-final
npm install
```

## Ejecución local

```bash
npm run dev
```

Después, abrir [http://localhost:5173](http://localhost:5173) en el navegador.

### Otros scripts

| Comando           | Descripción                                       |
| ----------------- | ------------------------------------------------- |
| `npm run build`   | Genera la versión de producción en `dist/`.       |
| `npm run preview` | Sirve localmente la versión generada con `build`. |
| `npm run lint`    | Revisa el código con oxlint.                      |

## API de palabras

Las palabras se validan con la API provista por la cátedra:

```
GET https://word-api-pied.vercel.app/api/validate?word=<palabra>
```

Responde `{ "exists": true }` o `{ "exists": false }`.

## Estructura del proyecto

```
src/
├── components/   # Componentes de la interfaz (pantalla de juego, formulario, cadena, fin de partida)
├── hooks/        # Lógica de la partida (useGame) y del contador (useTimer)
├── services/     # Llamadas a la API de palabras
├── App.tsx
└── main.tsx
```
