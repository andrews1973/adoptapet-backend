
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

// Importamos las credenciales de Firebase.
import serviceAccount from "../../credentials/firebase-service-account.json" with { type: "json" };

// Inicializamos Firebase Admin.
const firebaseApp = initializeApp({
    credential: cert(serviceAccount)
});

// Exportamos el servicio de autenticación.
export const auth = getAuth(firebaseApp);
