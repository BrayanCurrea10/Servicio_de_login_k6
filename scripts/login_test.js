
import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';


/**
 * Carga datos de usuarios desde un archivo CSV
 * 
 * Esta función utiliza SharedArray para cargar los datos una sola vez
 * en memoria compartida, evitando lecturas repetidas del archivo.
 * 
 * @returns {Array<{user: string, passwd: string}>} Array de objetos usuario/contraseña
 */
const users = new SharedArray('users', function () { 
  return open('../files/users.csv') 
    .split('\n')  // dividir en líneas el archivo
    .slice(1) // eliminar primera linea de archivo (cabecera)
    .map(line => { // Recorre cada línea para mapear a objeto
      const [user, passwd] = line.split(','); // Separa por coma → user, passwd
      return { user, passwd }; // devolver objeto con user y passwd
    });
});


/**
 * Configuración de opciones para el test de carga en k6
 * 
 * Define:
 * - El escenario: constant-arrival-rate (20 peticiones/segundo durante 2 minutos)
 * - Usuarios virtuales: 10-50 VUs para simular carga
 * - Umbrales de éxito:
 *   - 95% de solicitudes < 1.5 segundos
 *   - Tasa de error < 3%
 */
export const options = {
  scenarios: {
    load_test: {
      executor: 'constant-arrival-rate', // tipo de escenario
      rate: 20, // 20 peticiones por segundo
      timeUnit: '1s', // unidad de tiempo para el rate
      duration: '2m', // duración total del test
      preAllocatedVUs: 10, //número inicial de usuarios virtuales reservados
      maxVUs: 50, //número máximo de usuarios virtuales que puede escalar
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1500'], // el 95% de las solicitudes deben responder en < 1.5s
    http_req_failed: ['rate<0.03'],   // menos del 3% de las solicitudes deben fallar
  },
};

// Configurar callback para validar respuestas HTTP
http.setResponseCallback(
  http.expectedStatuses({ min: 200, max: 401 })
);


/**
 * Función principal del test de carga
 * 
 * Esta función se ejecuta repetidamente por cada usuario virtual (VU).
 * En cada iteración:
 * 1. Selecciona un usuario aleatorio del CSV
 * 2. Crea el payload JSON con credenciales
 * 3. Envía una petición POST al endpoint de login
 * 4. Valida que la respuesta sea correcta (200 u 401)
 * 5. Verifica que el tiempo de respuesta sea < 1.5 segundos
 * 6. Pausa 1 segundo antes de la siguiente iteración
 */
export default function () {
  // Elegir usuario aleatorio para simular diferentes credenciales
  const user = users[Math.floor(Math.random() * users.length)];

  // Construir payload JSON con las credenciales del usuario seleccionado
  const payload = JSON.stringify({
    username: user.user,
    password: user.passwd,
  });

  // Enviar petición POST al endpoint de autenticación
  // Cambiar la URL si se quiere apuntar a otro servicio
  const res = http.post(
    'https://fakestoreapi.com/auth/login',
    payload,
    {
      headers: {
        'Content-Type': 'application/json',
      },
      //expectedStatuses: [200, 401],
    }
  );


  /**
   * Validaciones (checks) del test
   * 
   * Se registran dos métricas de éxito/fallo:
   * 1. El status debe ser 200 (login exitoso) o 401 (credenciales inválidas)
   * 2. El tiempo de respuesta debe ser menor a 1500ms
   */
  check(res, {
    'status es 200 o 401': r => r.status === 200 || r.status === 401,
    'tiempo < 1.5s': r => r.timings.duration < 1500,
  });

  // Pausa de 1 segundo entre iteraciones para evitar looping instantáneo
  // dentro de cada usuario virtual
  sleep(1); 
}
