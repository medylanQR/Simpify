export const SIMPIFY_FAQS = [
  {
    id: 'hacienda-v44',
    question:
      '¿Simpify cumple con la Facturación Electrónica v4.4 del Ministerio de Hacienda en Costa Rica?',
    answer:
      'Sí. Simpify emite Factura Electrónica, Tiquete Electrónico, Nota de Crédito, Nota de Débito y Factura de Compra 100% alineados con las estructuras y validaciones v4.4 de la Dirección General de Tributación (Hacienda), incluyendo catálogo CABYS actualizado, tarifas de IVA diferenciadas y firma criptográfica .p12.',
  },
  {
    id: 'rep-credito',
    question:
      '¿Cómo maneja Simpify el Recibo Electrónico de Pago (REP) para ventas a crédito?',
    answer:
      'Cuando emitís facturas a crédito en Costa Rica, Simpify genera y envía automáticamente el Recibo Electrónico de Pago (REP) conforme a la normativa v4.4 al registrar cada abono parcial o cancelación total, vinculando la referencia del pago por SINPE Móvil, transferencia o efectivo con la factura original.',
  },
  {
    id: 'prueba-gratis',
    question: '¿Cómo funciona la prueba gratis de 14 días de Simpify?',
    answer:
      'Podés crear tu cuenta en minutos desde app.simpify.cr/registro y probar la plataforma sin compromiso durante 14 días. Incluye conciliación de pagos por SINPE Móvil, emisión de comprobantes electrónicos v4.4, acceso al Punto de Venta (POS) y soporte de nuestro equipo en Costa Rica para configurar tu llave criptográfica.',
  },
  {
    id: 'conciliacion-sinpe',
    question:
      '¿Cómo concilia Simpify los pagos de SINPE Móvil y evita comprobantes falsos?',
    answer:
      'Al vincular tu línea receptora de SINPE Móvil, Simpify valida cada ingreso directamente contra la confirmación bancaria oficial (BAC Credomatic, Banco Nacional, BCR, Promerica y más), bloqueando capturas de pantalla editadas y referencias duplicadas. Además, tus cajeros pueden confirmar cobros en modo consulta sin ver tus saldos bancarios.',
  },
  {
    id: 'contadores-multiempresa',
    question:
      '¿Ofrece acceso multi-empresa para contadores y reportes listos para D-104 y D-151?',
    answer:
      'Sí. Nuestra suite para contadores permite administrar múltiples cédulas físicas y jurídicas desde un solo panel, descargar paquetes completos de XML/PDF emitidos y recibidos, y exportar reportes contables consolidados listos para preparar las declaraciones D-104 (IVA) y D-151 sin digitación manual.',
  },
  {
    id: 'migracion-consecutivos',
    question:
      '¿Puedo migrar mis consecutivos y catálogo desde otro facturador electrónico?',
    answer:
      'Sí. Al configurar tu cuenta en Simpify podés indicar el último número consecutivo utilizado por sucursal y terminal para continuar la numeración oficial ante Hacienda sin saltos ni rechazos. También podés importar tu catálogo de productos, códigos CABYS y lista de clientes mediante Excel o CSV.',
  },
  {
    id: 'pos-offline',
    question:
      '¿El Punto de Venta (POS) de Simpify sigue operando si se cae el internet en el local?',
    answer:
      'Sí. Simpify POS cuenta con modo de contingencia local que permite seguir facturando, registrando ventas y emitiendo tiquetes térmicos de 80mm o 58mm aunque se interrumpa la conexión. Apenas regresa el internet, el sistema sincroniza automáticamente las ventas y transmite los comprobantes pendientes al Ministerio de Hacienda.',
  },
];
