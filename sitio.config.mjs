// Datos que cambian sin tocar el diseño. Después de editar: npm run build
export default {
  dominio: 'https://mmilostudio.com',
  marca: 'mmilo',
  responsable: 'Juan Camilo Quintero', // aparece en la política de privacidad
  correo: 'info@mmilostudio.com',
  whatsapp: '573157497665', // con indicativo de país, sin espacios ni +
  telefonoVisible: '+57 315 749 7665',

  linkedin: 'https://www.linkedin.com/company/mmilostudio', // vacío = no se muestra
  ciudad: 'Cali',
  departamento: 'Valle del Cauca',

  // Precio mínimo de cada servicio, por ejemplo '$2.000.000'. Vacío = la landing no muestra precio.
  // Orden: landing, sitio corporativo, tienda, plataforma, auditoría y rediseño, UX/UI
  precios: ['$800.000', '$1.600.000', '$2.500.000', '$5.000.000', '$600.000', '$1.500.000'],

  // Formulario: clave pública de https://web3forms.com
  // Mientras esté vacía, el formulario abre WhatsApp con el mensaje escrito.
  web3formsKey: '',

  // Google Tag Manager (GTM-XXXXXXX). Vacío = sin medición ni aviso de cookies.
  gtmId: '',

  // Solo si Search Console se verifica con etiqueta y no con el dominio.
  searchConsole: '',

  actualizado: '2026-12-31',
};
