-------------- 📌 PRUEBA DE CARGA – SERVICIO DE LOGIN ---------------------

Este repositorio contiene la implementación de una prueba de carga para el
servicio de autenticación (login), utilizando la herramienta k6, con el fin
de evaluar el desempeño del endpoint bajo un escenario de carga constante.

--------------------------------------------------
1. TECNOLOGÍAS UTILIZADAS
--------------------------------------------------

- Sistema Operativo: Windows 11
- Consola: PowerShell
- Editor de código: Visual Studio Code
- Herramienta de pruebas de performance: k6 v1.5.0
- Lenguaje del script: JavaScript (k6)

--------------------------------------------------
2. DESCRIPCIÓN DEL ESCENARIO DE PRUEBA
--------------------------------------------------

- Tipo de prueba: Prueba de carga
- Endpoint evaluado: https://fakestoreapi.com/auth/login

- Método HTTP: POST
- Carga aplicada:
  - 20 transacciones por segundo (TPS)
  - Duración: 1 minuto
  - Usuarios virtuales dinámicos (10 a 50 VUs)

- SLA definidos:
  - Tiempo de respuesta máximo: 1.5 segundos (p95)
  - Tasa de error técnico aceptable: menor al 3%

--------------------------------------------------
3. 📁 ESTRUCTURA DEL PROYECTO
--------------------------------------------------

El repositorio tiene la siguiente estructura:

CARGA DEL SERVICIO DE LOGIN
│
├── /files
│   └── users.csv              # Datos de entrada parametrizados (usuarios)
│
├── /scripts
│   └── login_test.js          # Script principal de prueba de carga en k6
│
├── /reports
│   ├── summary.txt            # Resumen de resultados de la ejecución
│  
│
├──── readme.md              # Instrucciones de ejecución y configuración
│ └── conclusiones.md        # Hallazgos y conclusiones de la prueba
│
└── .gitignore                 


--------------------------------------------------
4. INSTALACIÓN DE HERRAMIENTAS (DESDE CERO)
--------------------------------------------------

4.1 Instalar Visual Studio Code

1. Ir a: https://code.visualstudio.com
2. Descargar Visual Studio Code para Windows
3. Instalar usando las opciones por defecto

--------------------------------------------------

4.2 Instalar k6 (versión 1.5.0)

1. Abrir PowerShell como Administrador
2. Ejecutar el siguiente comando:

   winget install k6 --version 1.5.0

3. Verificar la instalación ejecutando:

   k6 version

Debe mostrarse la versión instalada (k6 v1.5.0)

--------------------------------------------------
5. CLONAR EL REPOSITORIO
--------------------------------------------------

1. Abrir PowerShell
2. Ubicarse en la carpeta donde se desea clonar el proyecto
3. Ejecutar:

   git clone <URL_DEL_REPOSITORIO_GITHUB>

4. Ingresar a la carpeta del proyecto:

   cd nombre-del-repositorio

--------------------------------------------------
6. ARCHIVO DE DATOS (CSV)
--------------------------------------------------

El archivo files/users.csv contiene los usuarios utilizados en la prueba.
Los datos son leídos dinámicamente por el script para simular múltiples
credenciales de autenticación.

Formato del archivo:

user,passwd
donero,ewedon
kevinryan,kev02937@
johnd,m38rmF$
derek,jklg*_56
mor_2314,83r5^_

--------------------------------------------------
7. EJECUCIÓN DE LA PRUEBA DE CARGA
--------------------------------------------------

1. Abrir PowerShell
2. Ubicarse en la carpeta raíz del proyecto
3. Ejecutar el siguiente comando:

   k6 run scripts/login_test.js --summary-export=reports/summary.txt

--------------------------------------------------
8. RESULTADOS DE LA EJECUCIÓN
--------------------------------------------------

- Durante la ejecución se mostrarán métricas en consola
- Al finalizar, se generará el archivo:

  reports/summary.txt

Este archivo contiene el resumen de métricas como:
- Tiempo de respuesta
- TPS alcanzados
- Tasa de error
- Usuarios virtuales utilizados

--------------------------------------------------
9. CONSIDERACIONES IMPORTANTES
--------------------------------------------------

- Las respuestas HTTP 401 (credenciales inválidas) se consideran válidas
  desde el punto de vista de performance, ya que el objetivo de la prueba
  es medir el desempeño del servicio y no la validez funcional de los datos.

- El script está configurado para tratar los códigos 200 y 401 como
  respuestas esperadas, evitando que estas afecten la métrica de errores
  técnicos (http_req_failed).

📌 Autor
Brayan Stiven Peña Currea
Analyst QA