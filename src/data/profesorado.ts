/**
 * Profesorado del departamento de Informática.
 *
 * Datos facilitados por el docente (diciembre de 2026): nombres, cargos y
 * módulos que imparte cada persona. No se inventan biografías ni méritos.
 *
 * Cómo editar:
 *   1. Ajusta `rol`, `ciclos` y `modulos` a la realidad del curso.
 *   2. La `bio` es una frase breve; el diseño admite hasta ~160 caracteres.
 *   3. Para poner foto, guarda la imagen en `public/images/equipo/<archivo>.jpg`
 *      y añade la ruta en `foto`, por ejemplo:
 *          foto: '/images/equipo/sandra.jpg'
 *      Si no hay `foto`, se muestra un círculo con las iniciales.
 *
 * Recuerda: para publicar una fotografía de una persona hace falta su permiso.
 */

export interface Docente {
  nombre: string;
  rol: string;
  ciclos: string[];
  modulos: string[];
  bio: string;
  /** Ruta a la fotografía en /public. Si no existe, se usan las iniciales. */
  foto?: string;
}

export const profesorado: Docente[] = [
  {
    nombre: 'Javi Fernández',
    rol: 'Jefatura del departamento',
    ciclos: ['DAM'],
    modulos: ['Programación', 'Programación multimedia y dispositivos móviles'],
    bio: 'Coordina el departamento y la Factoría. Programación y desarrollo móvil son su terreno.',
  },
  {
    nombre: 'Sandra Vela',
    rol: 'Redes y desarrollo web',
    ciclos: ['SMR', 'DAM'],
    modulos: ['Redes locales', 'Aplicaciones web', 'Acceso a datos'],
    bio: 'Del cableado a la base de datos: redes, aplicaciones web y acceso a datos.',
  },
  {
    nombre: 'Guillem Cassía',
    rol: 'Tutoría dual de DAM',
    ciclos: ['DAM', 'ESO', 'Bachillerato'],
    modulos: [
      'Digitalización (4º ESO)',
      'Informática (1º Bachillerato)',
      'Digitalización aplicada al sector productivo',
      'Lenguaje de marcas',
    ],
    bio: 'Digitalización en la ESO y el Bachillerato, y formación en el aula y en la empresa.',
  },
  {
    nombre: 'Santiago García',
    rol: 'Tutoría dual de SMR',
    ciclos: ['SMR', 'DAM'],
    modulos: ['Aplicaciones ofimáticas', 'Proyecto intermodular', 'Programación de servicios y procesos'],
    bio: 'Oficina, proyectos y servicios en red; acompaña al alumnado de SMR en su formación dual.',
  },
  {
    nombre: 'Javi Moreno',
    rol: 'Sistemas y equipos',
    ciclos: ['SMR'],
    modulos: [
      'Montaje y mantenimiento de equipos',
      'Digitalización aplicada a los sectores productivos',
      'Sistemas operativos en red',
      'Sistemas de gestión empresarial',
    ],
    bio: 'Equipos, sistemas operativos y gestión empresarial: la base técnica del ciclo.',
  },
  {
    nombre: 'Clara Cirac',
    rol: 'Interfaces y sistemas',
    ciclos: ['DAM', 'SMR'],
    modulos: [
      'Desarrollo de interfaces',
      'Programación en Python',
      'Sistemas operativos monopuestos',
      'Sistemas informáticos',
    ],
    bio: 'Interfaces, Python y sistemas; le importa que se entienda lo que hay debajo.',
  },
  {
    nombre: 'Adrián Ramírez',
    rol: 'Datos, seguridad y nube',
    ciclos: ['DAM'],
    modulos: ['Seguridad informática', 'Bases de datos', 'Entornos de desarrollo', 'Cloud y DevOps'],
    bio: 'Bases de datos, seguridad y despliegue en la nube: que lo que se construye aguante.',
  },
];
