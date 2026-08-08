# PruebaTecnicaBIM — Consulta de cuentas

Aplicación React Native en TypeScript que consume `GET /api/accounts`, lista
las cuentas y abre una pantalla de detalle al seleccionar una.

| | |
|---|---|
| React Native | 0.86.2 (CLI bare) |
| React | 19.2.3 |
| TypeScript | 5.8.3 |
| Navegación | React Navigation 7 (native stack) |
| Motor JS | Hermes |

---

## Cómo ejecutarlo

### Requisitos

- Node **≥ 22.11**
- Para iOS: Xcode con simulador, Ruby y Bundler (CocoaPods)
- Para Android: JDK 17 y un emulador configurado

### 1. Instalar

```sh
npm ci
```

Sólo para iOS, además:

```sh
bundle install && bundle exec pod install --project-directory=ios
```

### 2. Levantar la API

El enunciado define el contrato del servicio pero no incluye un backend, así
que el repo trae un **mock server sin dependencias** que responde exactamente
el JSON del enunciado. En su propia terminal:

```sh
npm run mock
```

Queda sirviendo en `http://localhost:3001/api/accounts`.

### 3. Levantar Metro

En una segunda terminal, y déjala abierta mientras uses la app:

```sh
npm start
```

### 4. Compilar y ejecutar

En una tercera terminal:

```sh
npm run ios
```

```sh
npm run android
```

En resumen, tres procesos a la vez:

| Terminal | Comando | Qué hace |
|---|---|---|
| 1 | `npm run mock` | Sirve la API en el puerto 3001 |
| 2 | `npm start` | Metro: empaqueta el JavaScript |
| 3 | `npm run ios` / `npm run android` | Compila e instala en el simulador |

> En Android la URL base apunta a `10.0.2.2` en lugar de `localhost`, porque el
> emulador no resuelve el `localhost` de la máquina anfitriona. Está resuelto
> en `src/config/env.ts`; no hay que tocar nada.

Para elegir un simulador concreto:

```sh
npm run ios -- --simulator "iPhone 16 Pro"
```

### Verificación estática

```sh
npm run typecheck
```

```sh
npm run lint
```

---

## Cómo ver cada estado de la UI

El mock server acepta variables de entorno para forzar cada escenario sin
tocar el código de la app:

| Comando | Qué se ve |
|---|---|
| `npm run mock` | Listado normal |
| `MOCK_DELAY=3000 npm run mock` | Indicador de carga |
| `MOCK_FAIL=500 npm run mock` | Error de servidor + botón **Reintentar** |
| `MOCK_EMPTY=1 npm run mock` | Estado vacío |
| `MOCK_DELAY=15000 npm run mock` | Timeout del cliente (corta a los 10 s) |

Detener el mock (`Ctrl+C`) y recargar la app reproduce el caso **sin
conexión**. El pull to refresh se prueba arrastrando la lista hacia abajo.

---

## Requerimientos solicitados

| Requerimiento | Dónde está resuelto |
|---|---|
| Consumir el servicio REST | `services/accountService.ts` sobre `services/http.ts` |
| Indicador de carga | `components/StateView.tsx` (modo `loading`) |
| Manejo de errores | `utils/errorMessage.ts` + errores tipados en `services/http.ts` |
| Cuentas en una `FlatList` | `screens/AccountsScreen.tsx` |
| Saldo formateado en moneda | `utils/currency.ts`, expuesto por `components/Amount.tsx` |
| Pull to refresh | `RefreshControl` en `screens/AccountsScreen.tsx` |
| TypeScript | `strict` activo, sin `any` en todo `src/` |
| Hooks | `hooks/useAccounts.ts` y `hooks/useAsync.ts` |
| Separar lógica y presentación | Hook con el estado, pantalla sólo con la vista |
| Componentes reutilizables | `components/` — ninguno conoce el dominio salvo `AccountCard` |
| **Extra:** pantalla de detalle | `screens/AccountDetail.tsx` (número, tipo y saldo) |

---

## Estructura

```
src/
├── app/          Raíz de la app y providers
├── components/   UI reutilizable, sin lógica de negocio
├── config/       URL base, timeout, moneda
├── hooks/        useAccounts (lógica de pantalla) y useAsync (genérico)
├── models/       Tipo Account y validación del payload
├── navigation/   Stack y tipado de rutas
├── screens/      AccountsScreen y AccountDetail
├── services/     accountService y cliente HTTP
├── theme/        Design tokens: color, espaciado, tipografía
└── utils/        Formato de moneda y traducción de errores
```

Cada capa conoce únicamente a la de abajo: la pantalla no sabe que detrás hay
HTTP y el servicio no sabe que delante hay una pantalla.

```
AccountsScreen ──> useAccounts ──> accountService ──> http ──> API
   (presenta)       (estado)       (endpoint +       (fetch,
                                    validación)       timeout)
```
