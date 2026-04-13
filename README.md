# Radio MB 

App sencilla en **React Native + Expo + TypeScript (TSX)** para reproducir una radio online apenas inicia la aplicación,
 mantener la reproducción en segundo plano y permitir cambiar la imagen de fondo solo si el usuario tiene rol **admin**.[1][2][3]

## Qué hace la app

- La pantalla inicial es la **radio**, no el login.
- La radio intenta **reproducirse automáticamente** al abrir la app usando `expo-audio`.[1]
- La reproducción se configura para **segundo plano** con `shouldPlayInBackground: true`.[1]
- El usuario puede **pausar o reanudar** la radio desde la propia app; para controles multimedia en pantalla bloqueada/notificación, el build nativo debe incluir la configuración de `expo-audio` en `app.json`.[1]
- El botón **Menú** permite iniciar sesión, cerrar sesión, pausar/reproducir y subir una imagen de fondo.
- La opción **Subir imagen de fondo** solo funciona para el usuario con rol `admin`.[2]
- La selección de archivo se limita a **imágenes** usando `expo-image-picker`.[2]

## Estructura del proyecto

```txt
App.tsx
app.json
src/
  config/
    radio.ts
  data/
    users.ts
  hooks/
    useRadioPlayer.ts
  services/
    auth.ts
    storage.ts
  screens/
    LoginScreen.tsx
    HomeScreen.tsx
  types/
    index.ts
```

## Flujo de uso

### 1. Inicio de la app

Cuando la app abre, carga la sesión guardada y la imagen de fondo almacenada si existen. Luego entra directo a la pantalla principal de radio y ejecuta la reproducción automática del stream.[1]

### 2. Radio en reproducción

La radio usa `expo-audio` con un `AudioPlayer` y se inicializa con modo silencioso permitido y reproducción en background. Eso permite que la app siga reproduciendo audio mientras no sea cerrada y el build esté configurado correctamente.[1]

### 3. Menú desplegable

Desde el botón **Menú** se puede:

- Iniciar sesión.
- Cerrar sesión.
- Pausar o reproducir la radio.
- Subir una imagen de fondo.

### 4. Login sencillo

El login es local y básico. Los usuarios se definen en `src/data/users.ts`, por ejemplo:

- `admin / 123456`
- `user / 123456`

La sesión se guarda localmente con `@react-native-async-storage/async-storage` para que no tengas que volver a iniciar sesión cada vez.[3]

### 5. Cambio de fondo

La imagen de fondo se muestra en la pantalla principal usando `ImageBackground`. Si el usuario es `admin`, puede abrir la galería y elegir una imagen; si no lo es, la app muestra un mensaje de permisos denegados.[2]

## Paquetes usados

Instala estos paquetes dentro del proyecto:[1][2][3]

```bash
npx expo install expo-audio
npx expo install expo-image-picker
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-safe-area-context
```

## Crear el proyecto

Si aún no lo creaste, usa este comando y elige **blank (TypeScript)** cuando Expo te lo pida:

```bash
npx create-expo-app --template
```

Luego entra a la carpeta del proyecto:

```bash
cd nombre-de-tu-app
```

## Ejecutar en desarrollo

```bash
npx expo start
```

Si necesitas probar Android con configuración nativa de audio en segundo plano, usa también:[1]

```bash
npx expo prebuild --clean
npx expo run:android
```

## Configuración de app.json

El archivo `app.json` debe incluir el plugin de `expo-audio` con `enableBackgroundPlayback: true` para habilitar reproducción en segundo plano, y el plugin de `expo-image-picker` para permisos de galería.[1][2]

Ejemplo:

```json
{
  "expo": {
    "name": "Radio MB",
    "slug": "radio-mb",
    "version": "1.0.0",
    "orientation": "portrait",
	"demas componentes sobre plugins que mantener"
    "plugins": [
      [
        "expo-audio",
        {
          "enableBackgroundPlayback": true,
          "enableBackgroundRecording": false,
          "recordAudioAndroid": false
        }
      ],
      [
        "expo-image-picker",
        {
          "photosPermission": "La app necesita acceder a tus fotos para cambiar la imagen de fondo.",
          "cameraPermission": false,
          "microphonePermission": false
        }
      ]
    ]
  }
}
```

## Comandos EAS

EAS Build permite generar builds para Android en formato **APK** o **AAB**. Expo documenta que el formato recomendado para Play Store es **AAB**, mientras que **APK** sirve para instalación directa en dispositivos o pruebas rápidas.[4][5]

### 1. Instalar EAS CLI

```bash
npm install -g eas-cli
```

### 2. Iniciar sesión en Expo

```bash
eas login
eas whoami
```

### 3. Configurar EAS en el proyecto

```bash
eas build:configure
```

Ese comando crea el archivo `eas.json` si todavía no existe.[6][5]

### 4. Crear `eas.json` "una vez exista no modificarlo"

### 5. Generar APK

```bash
eas build -p android --profile preview
```

Ese perfil genera un archivo **.apk** para instalar directamente en un teléfono Android.[4][5]

### 6. Generar AAB

```bash
eas build -p android --profile production
```

Ese perfil genera un archivo **.aab**, que es el formato recomendado para publicar en Google Play.[4][7]

## Flujo rápido de compilación

```bash
npm install -g eas-cli
cd nombre-de-tu-app
eas login
eas whoami
eas build:configure
eas build -p android --profile preview
eas build -p android --profile production
```

## Notas importantes

- Si `player.setActiveForLockScreen` aparece como `undefined`, no significa necesariamente que falle toda la reproducción, sino que tu build actual puede no estar exponiendo esa parte de la API todavía.[1]
- Para validar correctamente audio en segundo plano y notificación multimedia, conviene compilar con build nativo y no quedarse solo con Expo Go.[1]
- La URL `https://ssl.aloncast.com:1665/` debe ser un stream válido; si no reproduce, probablemente necesites la ruta exacta del stream del servidor de radio.[1]

## Credenciales de prueba

```txt
admin / 123456
user / 123456
```

## Resumen funcional

La app abre directamente en la radio, intenta reproducir el stream al iniciar, guarda sesión e imagen de fondo localmente y solo permite cambiar el fondo si el usuario autenticado tiene rol `admin`.[1][2][3]