# PruebaTecnicaBIM

App React Native (CLI bare) en TypeScript estricto.

| | |
|---|---|
| React Native | 0.86.2 |
| React | 19.2.3 |
| TypeScript | 5.8.3 |
| Motor JS | Hermes |

## Arranque

```sh
npm start          # Metro
npm run ios        # compila y lanza en simulador iOS
npm run android    # compila y lanza en emulador Android
```

Si es el primer arranque en una máquina nueva:

```sh
npm ci && bundle install && bundle exec pod install --project-directory=ios
```

## Calidad

```sh
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm test           # jest
```

## Estructura

```
src/
├── app/          Raíz de la app y providers
├── components/   UI reutilizable, sin lógica de negocio
├── screens/      Pantallas (una carpeta/archivo por pantalla)
├── hooks/        Hooks reutilizables
├── services/     Acceso a datos (HTTP, almacenamiento)
├── theme/        Design tokens: color, espaciado, tipografía
└── utils/        Helpers puros
```

### Criterios

- **Los componentes no llaman a la red.** Los datos entran por props o por un
  hook que se apoya en `services/`. Facilita testear la UI en aislamiento.
- **Sin números mágicos ni colores sueltos en los estilos.** Todo sale de
  `useTheme()`, que resuelve el modo claro/oscuro en un único sitio.
- **Estilos vía `createStyles(theme)` + `useMemo`**, no objetos inline: evita
  recrear estilos en cada render y mantiene el linter limpio.
- **Estados asíncronos como unión discriminada** (`useAsync`), para que la UI
  esté obligada a cubrir carga y error en vez de arrastrar flags sueltos.

### Alias de imports

`@/` apunta a `src/`, por ejemplo `import { useTheme } from '@/theme'`.

Se resuelve en tres sitios que **deben mantenerse sincronizados**:

| Ámbito | Archivo |
|---|---|
| Runtime | `metro.config.js` (`resolver.resolveRequest`) |
| Tipos | `tsconfig.json` (`compilerOptions.paths`) |
| Tests | `jest.config.js` (`moduleNameMapper`) |

Está implementado con el resolver nativo de Metro para no depender de
`babel-plugin-module-resolver`.
