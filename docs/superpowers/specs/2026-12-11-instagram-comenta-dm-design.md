# Comenta «HOME» → DM en Instagram (@denverhomestory) — diseño

Fecha: 11-dic-2026 · Estado: APROBADO por Ender el 11-dic-2026 · Autor: Claude con Ender

## 1. Qué queremos y por qué

Los reels de DHS piden «Comment HOME». Hoy, quien comenta no recibe nada, o lo contesta una persona a mano horas después. Queremos que **cada persona que comente HOME reciba en minutos un DM de @denverhomestory con una pregunta corta y el enlace medido a la calculadora**. Así el comentario se convierte en una visita a nuestra web y podemos medir qué vídeo trae gente nueva.

- Primera prueba real: la pieza de **Croke-Patterson, domingo 20-dic** (ya programada en Buffer).
- Medida de éxito: los clics del DM llegan a la web etiquetados (`utm_source=instagram&utm_medium=dm&utm_campaign=home`) y se ven separados por vídeo.
- Por qué una herramienta propia y no ManyChat: el dato y el enlace quedan en nuestro sistema, sin cuota mensual, y luego sirve para otras agencias de Eko.

## 2. Objetivos, no-objetivos, anti-objetivos

**Objetivos**
- Detectar comentarios con la palabra HOME en los posts de @denverhomestory y responder con **un** DM privado (Private Reply).
- Dejar registro de cada comentario visto, cada DM enviado y cada fallo.
- Funcionar el 20-dic sin depender de que Meta apruebe nada.

**No-objetivos (v1)**
- TikTok, comentarios de Facebook, otras cuentas de Instagram.
- Conversar por DM con la IA. Si la persona contesta, lo lleva un humano desde la app de Instagram.
- Crear un lead por cada comentario. El lead nace, como hoy, cuando la persona deja su email en la calculadora.

**Anti-objetivos (aunque funcione técnicamente, sería un fracaso si…)**
- Manda DM a quien no lo pidió («home sweet home» en un post cualquiera, comentarios viejos acumulados al encenderlo).
- Manda dos DM a la misma persona por el mismo post.
- Se dispara sin freno: un bucle o un post viral que queme la cuenta.
- El texto del DM incumple Fair Housing o la Regla 6.10 de Colorado sobre publicidad.

## 3. Lo que ya está probado (spike del 11-dic, desechable)

App de Meta «DHS Comment Test» (ID 2729755440789421, modo desarrollo), portfolio «Ender Jose Ocando Hung», IG id `17841433322689107`.
- ✅ `GET /{ig-id}/media?fields=id,timestamp,comments_count,comments{id,text,username,timestamp}` lee los comentarios. Vio el «Home» de @enderjnets.
- ✅ `POST /{ig-id}/subscribed_apps?subscribed_fields=comments,messages` → `success`.
- ✅ `POST /{ig-id}/messages` con `recipient={"comment_id": …}` → DM entregado (confirmado en la bandeja de @enderjnets).
- 🔴 El primer DM falló con el error #200 («disabled access to Instagram Direct Messaging Outside of Instagram App»). Se arregla en la app de IG: Controles de mensajes → Herramientas conectadas. Ya está activado.
- ❌ El webhook del comentario **no llegó**. La documentación de Meta dice que la app debe estar «published or Live» y que hace falta «Advanced Access … for comments». Eso pasa por App Review y tarda días.

**Datos exactos del spike** (para el cliente de la API y las pruebas):
- API: `graph.facebook.com` **v27.0**. App con caso de uso «Unified login».
- Token: **de usuario**, sacado del Explorador de la API Graph con `instagram_basic`, `instagram_manage_comments` e `instagram_manage_messages`, sin ningún permiso `pages_*`.
- La página de FB de DHS **no** está en el portfolio, así que hoy no hay token de página.
- Errores reales vistos:
  - código 200 con «The account owner has disabled access to Instagram Direct Messaging Outside of Instagram App»;
  - código 2500, error de sintaxis en `fields`.
- El spike leyó `username` pero **no** `from{id}`. Hay que comprobar que `from.id` viene en los comentarios antes de usarlo como clave (§5.4). Si no viene, la clave «una persona por post» pasa a ser `username`.

## 4. Enfoques considerados

| | Enfoque | A favor | En contra |
|---|---|---|---|
| A | **Consultar comentarios cada minuto (polling) y, en paralelo, pedir App Review** → cuando se apruebe, añadir el webhook | Funciona el 20-dic con lo ya probado; el polling se queda como red de seguridad | Retraso de hasta ~1 min; consume llamadas a la API |
| B | Solo polling | Lo más simple | Nunca llega a ser instantáneo; para dar servicio a otras agencias acabaremos necesitando la revisión de todos modos |
| C | Esperar a App Review; ManyChat para Croke si no llega | Arquitectura «correcta» desde el día uno | Riesgo alto de no llegar al 20-dic; doble trabajo |

**Elegido: A** (Ender, 11-dic).

## 5. Diseño

### 5.1 Trabajador de fondo
- Un bucle nuevo `_instagram_comments_loop` en `backend/app/main.py`, con el mismo patrón que los demás (`asyncio.sleep`, captura de errores, `_waits`).
- Intervalo `IG_COMMENT_POLL_SECONDS=60`, con un mínimo de 30.
- Interruptor `IG_COMMENT_DM_ENABLED=false` por defecto.
- Solo actúa sobre la organización de DHS: misma regla que `CONTENT_ORG_ID`.

### 5.2 Qué posts se vigilan *(propuesta mía, Ender la confirma)*
- Solo posts de los **últimos 7 días**, porque Instagram solo permite la respuesta privada dentro de ese plazo.
- **Y** solo aquellos cuyo pie de foto contiene la llamada «HOME». Así un post normal con «home sweet home» no dispara nada.
- Por tick: `GET /{ig-id}/media?fields=id,caption,timestamp,comments_count&limit=15`. Solo se piden los comentarios (`GET /{media-id}/comments?fields=id,text,username,timestamp,from`) de los posts cuyo `comments_count` cambió desde el último tick.

### 5.3 Cuándo un comentario cuenta
- Contiene la palabra `HOME` como palabra suelta, sin importar mayúsculas ni signos: «HOME», «home!», «Home 🏡» sí; «homes», «hometown» no.
- No es de la propia cuenta @denverhomestory.
- Es posterior al momento en que se encendió el interruptor (`IG_COMMENT_DM_SINCE`, que se fija al activar). **Nunca se responde el atraso acumulado.**
- Esa persona aún no recibió DM por ese post.

### 5.4 Tabla nueva `instagram_comment_replies`
Columnas: `comment_id` (único), `media_id`, `ig_user_id`, `username`, `text`, `commented_at`, `matched` (bool), `status` (`skipped`/`sent`/`failed`), `message_id`, `error`, `created_at`.
- Índice único por `comment_id`: el mismo comentario nunca se procesa dos veces.
- Índice único parcial `(media_id, ig_user_id) WHERE status='sent'`: una persona, un DM por post.
- Se guarda también lo que **no** cuenta (`matched=false`), para poder auditar.
- Migración Alembic con RLS por organización, como el resto de tablas.

### 5.5 El DM
- `POST /{ig-id}/messages` con `recipient={"comment_id": "<id>"}` y `message={"text": "<texto>"}`.
- Destino (Ender, 11-dic): **la valoración**, porque Croke habla a propietarios («what's it worth today?»). `https://www.denverhomestory.com/?intent=value&utm_source=instagram&utm_medium=dm&utm_campaign=home&utm_content=<x>#consult`. Los UTM van **antes** del `#`.
  - El destino es configurable (`IG_COMMENT_DM_URL`). Un vídeo para inquilinos podría apuntar a `/calculator`.
  - *Decisión mía:* `<x>` = `piece-{id}` cuando el post se pueda casar con su `ContentPublication`, para que el clic salga en el informe por pieza (`analytics.py`); si no, `ig-{media_id}`.
- Texto en inglés, aprobado por Ender (§7.1). Configurable (`IG_COMMENT_DM_TEXT`). Antes de usarlo pasa por `services/fair_housing.py`.
- Freno: como máximo `IG_COMMENT_DM_MAX_PER_HOUR=60` DM por hora. Si se supera, se para y avisa.
- **Correduría (Regla 6.10.A.4, *decisión mía, prudente*):** el DM acaba con la misma línea de correduría que el pie de foto aprobado de Croke, sacada de la configuración y nunca escrita de memoria. La regla pide la correduría en «All Advertising», y un DM con enlace comercial lo tratamos como anuncio.

### 5.5 bis Qué pasa con los comentarios mientras está parado *(decisión mía)*
- Estado nuevo `pending`: un comentario que cuenta, pero llega con el freno activo o con fallos, se guarda como `pending` y se envía en el siguiente tick hábil, siempre que siga dentro de los 7 días.
- Freno por hora: se reanuda solo en la hora siguiente.
- Error 190 (token): no se reanuda solo. Espera un token nuevo; al volver, despacha los `pending` que sigan dentro de plazo.
- «No responder el atraso» se refiere **solo** a lo anterior al primer encendido (`IG_COMMENT_DM_SINCE`, que se guarda en la base la primera vez que se enciende).

### 5.6 Token
- Al principio: token de usuario **de larga duración (60 días)**, intercambiado con la clave secreta de la app. Vive en `.env` del VPS como `IG_ACCESS_TOKEN` y nunca sale en logs (`logging_redact.py`).
- Error 190 (token caducado o revocado) → el trabajador se detiene y avisa por `ops_alert.send_operator_alert`. Además, un recordatorio en el calendario el día 50.
- Más adelante, cuando Meta apruebe: token permanente de usuario del sistema. Hoy está bloqueado porque Meta exige iniciar sesión en Instagram en Business Suite, y ese inicio de sesión da error.

### 5.7 Avisos al operador
Por `ops_alert`, respetando su cupo diario, en estos casos:
- Token caído.
- Más de 3 fallos seguidos de envío.
- Se alcanza el freno por hora.
- El primer DM real enviado, para que Ender vea que funciona.

### 5.8 Revisión de Meta (en paralelo)
- Pedir acceso avanzado para `instagram_manage_comments` e `instagram_manage_messages` y pasar la app a Live.
- Requisitos: URL de política de privacidad, vídeo de demostración y posiblemente verificar el negocio.
- Cuando se apruebe: endpoint `api/v1/webhooks/instagram.py`, con el mismo patrón que `whatsapp.py` (verificación del `hub.challenge` y firma `X-Hub-Signature-256`). Alimentaría la misma tabla y el mismo envío, y el polling se queda como red de seguridad.

### 5.9 Puesta en marcha
1. Desplegar con el interruptor apagado.
2. El 18 o 19-dic, Ender comenta «HOME» desde @enderjnets en un post con la llamada → comprobar el DM y la fila en la tabla.
3. El 20-dic, encendido para Croke. Revisar el primer día los avisos y los clics en `landing_analytics`.

## 6. Pruebas
- Unitarias:
  - La regla de coincidencia (§5.3), con casos «HOME», «homes», emoji y mayúsculas.
  - El deduplicado.
  - El freno por hora.
  - Que no se responda el atraso.
- Cliente de la API de Meta con respuestas grabadas (fixtures): éxito, error 190, error #200 y límite de llamadas.
- Prueba real del paso 2 de §5.9 antes del 20-dic.

## 6 bis. Croke (pieza 212)
- Ender eligió (11-dic) añadir HOME al pie. Línea aprobada:
  - *«Own an older Denver home and wonder what it's worth today? Comment HOME and we'll DM you a free way to find out, or call or text (720) 824-9313 (Clara, our AI assistant, answers 24/7)…»*
- Se conserva la línea de correduría que ya tiene el pie.
- **Orden obligatorio:** el pie se cambia **solo después** de que la prueba del 18/19-dic pase.
  - Si el sistema no está listo, Croke sale con su pie actual. Un pie que promete un DM que nunca llega es un anti-objetivo (§2).
  - Buffer recibe el post hacia el 16-dic. El cambio se hace en la pieza y en Buffer, con el OK de Ender en ese momento.
- **La prueba tiene que hacerla una cuenta SIN rol en la app** (no @enderjnets). El DM de la prueba solo llegó a una cuenta enlazada al administrador. Si a una cuenta sin rol no le llega el DM en modo desarrollo, el plan A no sirve para el 20-dic: Croke sale sin la línea HOME y se pide la revisión de Meta.

## 7. Pendiente de Ender
1. ✅ **Texto del DM** (Ender, 11-dic):
   *«Thanks for commenting! 🏰 Curious what your Denver home is worth today? Start here, it's free: <link>*
   *Engel & Voelkers · Each office independently owned and operated»*
   - La línea de correduría sale de la configuración, igual que en el pie aprobado.
   - El texto pasa antes por `fair_housing.py`.
2. Regla de §5.2 aplicada a Croke: el post cuenta si su pie contiene la frase «Comment HOME», sin importar mayúsculas.

## 8. Lo que decide quien lo construya
- Nombres exactos de funciones y módulos (`services/instagram_comments.py`, `services/instagram_api.py`).
- Cómo guardar el `comments_count` del tick anterior (en memoria o en la tabla).
- Detalle de reintentos ante errores 5xx de Meta.
