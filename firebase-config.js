/* Configuración de Firebase de la app de choferes.
   Se copia desde la consola de Firebase: Configuración del proyecto → Tus apps → App web → SDK (Configuración).
   Estos valores no son secretos: identifican el proyecto. La seguridad la dan el ingreso con Google
   y las reglas de Firestore (archivo firestore.rules).
   Mientras sea null, la app funciona solo en este dispositivo, sin compartir datos. */
window.CUSTODIA_FIREBASE = {
    apiKey: "AIzaSyCTYs3gvn5Y4awb5_w45VyfZbsQgtsy01Q",
    authDomain: "custodia-9f7f3.firebaseapp.com",
    projectId: "custodia-9f7f3",
    storageBucket: "custodia-9f7f3.firebasestorage.app",
    messagingSenderId: "599922874774",
    appId: "1:599922874774:web:c7ca3a8452cf6018dc65b7"
};
/* Ejemplo:
window.CUSTODIA_FIREBASE = {
    apiKey: "AIza...",
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "tu-proyecto",
    storageBucket: "tu-proyecto.firebasestorage.app",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
};
*/
