import type { StudentType } from '../types/StudentType';

export const students: StudentType[] = [
  {
    id: 1,
    firstName: 'Олена',
    lastName: 'Коваленко',
    specialty: 'Інженерія програмного забезпечення',
    course: 3,
    skills: [
      { id: 1, name: 'TypeScript', level: 'Високий', experience: '2 роки', description: 'Розробка типізованих вебзастосунків.' },
      { id: 2, name: 'React', level: 'Середній', experience: '1 рік', description: 'Створення компонентів та роботи зі станом.' },
      { id: 3, name: 'Next.js', level: 'Середній', experience: '6 місяців', description: 'Маршрутизація та створення backend API.' },
    ],
  },
  {
    id: 2,
    firstName: 'Андрій',
    lastName: 'Шевченко',
    specialty: "Комп'ютерні науки",
    course: 4,
    skills: [
      { id: 1, name: 'Python', level: 'Високий', experience: '3 роки', description: 'Аналіз даних та написання скриптів.' },
      { id: 2, name: 'SQL', level: 'Середній', experience: '1 рік', description: 'Проєктування баз даних та запити.' },
    ],
  },
  {
    id: 3,
    firstName: 'Марія',
    lastName: 'Бондаренко',
    specialty: 'Інженерія програмного забезпечення',
    course: 2,
    skills: [
      { id: 1, name: 'Java', level: 'Середній', experience: '1 рік', description: 'Обʼєктно-орієнтоване програмування.' },
      { id: 2, name: 'Git', level: 'Високий', experience: '2 роки', description: 'Робота з системою контролю версій.' },
    ],
  },
  {
    id: 4,
    firstName: 'Іван',
    lastName: 'Мельник',
    specialty: 'Автоматизація та робототехніка',
    course: 1,
    skills: [
      { id: 1, name: 'C++', level: 'Високий', experience: '2 роки', description: 'Програмування мікроконтролерів.' },
      { id: 2, name: 'MATLAB', level: 'Початковий', experience: '3 місяці', description: 'Моделювання систем керування.' },
    ],
  },
  {
    id: 5,
    firstName: 'Софія',
    lastName: 'Ткаченко',
    specialty: 'Кібербезпека',
    course: 3,
    skills: [
      { id: 1, name: 'Linux', level: 'Високий', experience: '2 роки', description: 'Адміністрування серверів.' },
      { id: 2, name: 'Мережі', level: 'Середній', experience: '1 рік', description: 'Налаштування та захист мереж.' },
    ],
  },
];
