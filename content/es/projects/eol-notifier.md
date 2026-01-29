---
title: "EOL Notifier"
slug: "eol-notifier"
client: "Múltiples sectores"
sector: "Industrial IoT"
image: "/images/projects/eol-notifier-hero.jpg"
featured: true
technologies:
  - "Python"
  - "Node.js"
  - "Modbus"
  - "OPC-UA"
  - "MQTT"
  - "PostgreSQL"
  - "Vue.js"
  - "Telegram Bot API"
gallery:
  - "/images/projects/eol-notifier-dashboard.jpg"
  - "/images/projects/eol-notifier-config.jpg"
  - "/images/projects/eol-notifier-alerts.jpg"
results:
  - metric: "Reducción tiempo respuesta"
    value: "85%"
  - metric: "Canales de notificación"
    value: "7+"
  - metric: "Eventos procesados/día"
    value: "10K+"
---

## El Desafío

Las empresas industriales necesitan ser notificadas inmediatamente cuando ocurren eventos críticos en sus sistemas de producción. Sin embargo, estas notificaciones pueden provenir de múltiples fuentes heterogéneas:

- PLCs y controladores industriales (Modbus, OPC-UA)
- Sensores IoT conectados vía MQTT
- Bases de datos con reglas de negocio
- Sistemas SCADA y aplicaciones legacy

La complejidad radica en:
1. **Integrar múltiples protocolos** sin un middleware común
2. **Enrutar inteligentemente** las alertas según prioridad y responsable
3. **Garantizar entrega** incluso con conectividad limitada
4. **Evitar fatiga de alertas** con escalado y agrupación inteligente

## La Solución

EOL Notifier es un sistema modular de notificación industrial que actúa como hub central de eventos:

### Arquitectura

**Capa de Captura (Input Layer)**
- Drivers nativos para Modbus RTU/TCP, OPC-UA, MQTT
- Conectores SQL para PostgreSQL, MySQL, SQL Server
- API REST para integraciones custom
- Sistema de plugins extensible

**Capa de Procesamiento**
- Motor de reglas configurable sin código
- Priorización y escalado automático
- Deduplicación y agrupación de eventos similares
- Cola de eventos con retry automático

**Capa de Notificación (Output Layer)**
- SMS vía pasarelas GSM/GPRS
- Email con templates personalizables
- Telegram Bot con botones interactivos
- Webhooks para integraciones
- Notificaciones push móviles

### Características Destacadas

**Dashboard Web en Tiempo Real**
- Visualización de eventos activos
- Histórico y análisis de tendencias
- Configuración visual de reglas
- Gestión de usuarios y permisos

**Configuración Flexible**
- Sin necesidad de programación
- Templates de notificación personalizables
- Horarios y turnos de guardia
- Escalado automático si no hay respuesta

**Alta Disponibilidad**
- Arquitectura redundante
- Cola de mensajes persistente
- Reconexión automática
- Logs completos para auditoría

## Tecnologías Utilizadas

- **Backend:** Python (AsyncIO) para alta concurrencia
- **Protocolos:** pymodbus, asyncua, paho-mqtt
- **Cola:** Redis para eventos en tránsito
- **Base de datos:** PostgreSQL para configuración y logs
- **Frontend:** Vue.js 3 + Vite
- **APIs externas:** Twilio (SMS), Telegram Bot API, SendGrid (email)

## Impacto

EOL Notifier ha sido implementado en:
- Plantas de producción 24/7
- Sistemas de tratamiento de aguas
- Granjas solares y eólicas
- Laboratorios de investigación

Permitiendo a nuestros clientes reducir drásticamente el tiempo de respuesta a incidencias críticas y evitar paros de producción costosos.
