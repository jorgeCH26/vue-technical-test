# Gestión de Tarifas (Vue Technical Test)

Aplicación en Vue 3 para **consultar** y **dar de alta** tarifas.

- **Consulta**: consume un endpoint vía POST enviando `{ idTarifa: "12" }` y muestra resultados normalizados.
- **Alta**: captura un registro y lo guarda **localmente** (localStorage) para que aparezca en Consulta.

## Stack

- Vue 3 + TypeScript + Vite
- Vue Router (rutas: Consulta / Alta)
- Pinia (estado global de consulta)
- Axios (cliente HTTP con `baseURL`)
- Vuetify (layout y componentes en Alta)
- TailwindCSS + DaisyUI (estilos existentes)
- vee-validate + yup (validaciones del formulario de Alta)

## UX / Funcionalidad

- Loader full screen durante la consulta.
- Persistencia del formulario de Alta (draft) en localStorage.
- Persistencia de tarifas dadas de alta en localStorage.
- Mappers para tolerar diferencias de tipos en la respuesta (normalización del API).

## Configuración de API

En desarrollo, se usa un **proxy** para evitar CORS:

- La app llama a `/api/...`
- Vite redirige `/api` al backend configurado en `vite.config.ts`

Opcionalmente, puedes definir una URL base personalizada con la variable:

- `VITE_API_BASE_URL`

## Comandos

- Instalar dependencias: `npm install`
- Levantar dev server: `npm run dev`
- Build de producción: `npm run build`
- Preview del build: `npm run preview`

## Notas

- Claves de localStorage usadas:
	- `altaTarifaDraft`: borrador del formulario de Alta
	- `localTarifas`: tarifas guardadas localmente
