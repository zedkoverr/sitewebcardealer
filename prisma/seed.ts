import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const vehicles = [
  {
    slug: 'tesla-model-3-performance-2022',
    brand: 'Tesla',
    model: 'Model 3 Performance',
    year: 2022,
    price: 57990,
    mileage: 18000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 513,
    bodyType: 'Berline',
    color: 'Blanc nacré',
    availability: 'disponible',
    tags: 'Nouveau,Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1549924231-f129b911e442,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    description:
      'Tesla Model 3 Performance avec Autopilot, intérieur premium et autonomie longue distance.'
  },
  {
    slug: 'peugeot-3008-gt-line-2021',
    brand: 'Peugeot',
    model: '3008 GT Line',
    year: 2021,
    price: 28990,
    mileage: 36000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    power: 130,
    bodyType: 'SUV',
    color: 'Bleu Célèbes',
    availability: 'disponible',
    tags: 'Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1489515217757-5fd1be406fef',
    description:
      'SUV familial avec i-Cockpit, toit panoramique et aides à la conduite.'
  },
  {
    slug: 'bmw-x5-m-sport-2020',
    brand: 'BMW',
    model: 'X5 M Sport',
    year: 2020,
    price: 64990,
    mileage: 42000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    power: 265,
    bodyType: 'SUV',
    color: 'Gris Sophisto',
    availability: 'reservé',
    tags: 'Réservé',
    imageUrls:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef,https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1502877338535-766e1452684a',
    description:
      'BMW X5 M Sport avec suspensions adaptatives, sellerie cuir et pack innovation.'
  },
  {
    slug: 'audi-a4-avant-2021',
    brand: 'Audi',
    model: 'A4 Avant S line',
    year: 2021,
    price: 39990,
    mileage: 29000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 150,
    bodyType: 'Break',
    color: 'Noir Mythic',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1549924231-f129b911e442,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023',
    description:
      'Break premium avec cockpit virtuel, assistance conduite adaptative et grand coffre.'
  },
  {
    slug: 'renault-zoe-iconic-2020',
    brand: 'Renault',
    model: 'Zoé Iconic',
    year: 2020,
    price: 17990,
    mileage: 27000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 135,
    bodyType: 'Citadine',
    color: 'Bleu Aztèque',
    availability: 'disponible',
    tags: 'Électrique',
    imageUrls:
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8',
    description:
      'Citadine électrique avec écran tactile, recharge rapide et pack connectivité.'
  },
  {
    slug: 'mercedes-cla-200-amg-line-2022',
    brand: 'Mercedes-Benz',
    model: 'CLA 200 AMG Line',
    year: 2022,
    price: 43990,
    mileage: 15000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 163,
    bodyType: 'Coupé',
    color: 'Rouge Jupiter',
    availability: 'disponible',
    tags: 'Nouveau',
    imageUrls:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
    description:
      'Coupé sportif avec ambiance lumineuse, double écran MBUX et sièges chauffants.'
  },
  {
    slug: 'volkswagen-golf-gte-2020',
    brand: 'Volkswagen',
    model: 'Golf GTE',
    year: 2020,
    price: 25990,
    mileage: 33000,
    fuel: 'Hybride rechargeable',
    transmission: 'Automatique',
    power: 204,
    bodyType: 'Compacte',
    color: 'Gris Dolphin',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c,https://images.unsplash.com/photo-1549924231-f129b911e442,https://images.unsplash.com/photo-1502877338535-766e1452684a',
    description:
      'Compacte hybride rechargeable avec conduite semi-autonome et écran Discover Pro.'
  },
  {
    slug: 'toyota-yaris-cross-2023',
    brand: 'Toyota',
    model: 'Yaris Cross',
    year: 2023,
    price: 27990,
    mileage: 9000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    power: 116,
    bodyType: 'SUV',
    color: 'Beige',
    availability: 'disponible',
    tags: 'Nouveau',
    imageUrls:
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    description:
      'SUV urbain hybride avec écran 9 pouces, caméra 360 et aides à la conduite.'
  },
  {
    slug: 'ford-mustang-mach-e-2022',
    brand: 'Ford',
    model: 'Mustang Mach-E',
    year: 2022,
    price: 52990,
    mileage: 21000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 351,
    bodyType: 'SUV',
    color: 'Bleu Grabber',
    availability: 'disponible',
    tags: 'Électrique',
    imageUrls:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023',
    description:
      'SUV électrique sportif avec grand écran tactile et autonomie longue distance.'
  },
  {
    slug: 'mini-cooper-s-2021',
    brand: 'Mini',
    model: 'Cooper S',
    year: 2021,
    price: 24990,
    mileage: 24000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 178,
    bodyType: 'Citadine',
    color: 'Vert anglais',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
    description:
      'Citadine premium agile avec toit panoramique et système audio Harman.'
  },
  {
    slug: 'citroen-c5-aircross-2020',
    brand: 'Citroën',
    model: 'C5 Aircross Shine',
    year: 2020,
    price: 23990,
    mileage: 48000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    power: 130,
    bodyType: 'SUV',
    color: 'Blanc Banquise',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1549924231-f129b911e442,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1494976388531-d1058494cdd8',
    description:
      'SUV confortable avec suspensions progressives et intérieur modulable.'
  },
  {
    slug: 'hyundai-kona-electric-2021',
    brand: 'Hyundai',
    model: 'Kona Electric',
    year: 2021,
    price: 30990,
    mileage: 26000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 204,
    bodyType: 'SUV',
    color: 'Gris foncé',
    availability: 'disponible',
    tags: 'Électrique',
    imageUrls:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef,https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1542282088-72c9c27ed0cd',
    description:
      'SUV électrique avec autonomie étendue, sièges chauffants et connectivité Bluelink.'
  },
  {
    slug: 'kia-ev6-gt-line-2023',
    brand: 'Kia',
    model: 'EV6 GT Line',
    year: 2023,
    price: 58990,
    mileage: 12000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 325,
    bodyType: 'Crossover',
    color: 'Noir',
    availability: 'disponible',
    tags: 'Nouveau',
    imageUrls:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1549924231-f129b911e442,https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
    description:
      'Crossover électrique haut de gamme avec recharge ultra rapide et cockpit panoramique.'
  },
  {
    slug: 'porsche-macan-2021',
    brand: 'Porsche',
    model: 'Macan',
    year: 2021,
    price: 69990,
    mileage: 22000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 265,
    bodyType: 'SUV',
    color: 'Gris argent',
    availability: 'disponible',
    tags: 'Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c,https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8',
    description:
      'SUV sportif avec châssis dynamique, intérieur cuir et pack sport chrono.'
  },
  {
    slug: 'volvo-xc60-2022',
    brand: 'Volvo',
    model: 'XC60 Recharge',
    year: 2022,
    price: 55990,
    mileage: 19000,
    fuel: 'Hybride rechargeable',
    transmission: 'Automatique',
    power: 350,
    bodyType: 'SUV',
    color: 'Bleu denim',
    availability: 'disponible',
    tags: 'Nouveau,Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1502877338535-766e1452684a',
    description:
      'SUV hybride premium avec ambiance scandinave et aides à la conduite complètes.'
  },
  {
    slug: 'seat-leon-fr-2020',
    brand: 'Seat',
    model: 'Leon FR',
    year: 2020,
    price: 20990,
    mileage: 40000,
    fuel: 'Essence',
    transmission: 'Manuelle',
    power: 150,
    bodyType: 'Compacte',
    color: 'Rouge',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
    description:
      'Compacte sportive avec finition FR, instrumentation digitale et volant chauffant.'
  },
  {
    slug: 'opel-mokka-2021',
    brand: 'Opel',
    model: 'Mokka',
    year: 2021,
    price: 21990,
    mileage: 31000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 130,
    bodyType: 'SUV',
    color: 'Orange',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1489515217757-5fd1be406fef,https://images.unsplash.com/photo-1502877338535-766e1452684a',
    description:
      'SUV compact avec tableau de bord numérique et aide au stationnement.'
  },
  {
    slug: 'lexus-ux-250h-2022',
    brand: 'Lexus',
    model: 'UX 250h',
    year: 2022,
    price: 37990,
    mileage: 17000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    power: 184,
    bodyType: 'SUV',
    color: 'Gris titane',
    availability: 'disponible',
    tags: 'Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    description:
      'SUV hybride premium avec sellerie cuir, affichage tête haute et audio Mark Levinson.'
  },
  {
    slug: 'fiat-500e-2023',
    brand: 'Fiat',
    model: '500e',
    year: 2023,
    price: 25990,
    mileage: 6000,
    fuel: 'Électrique',
    transmission: 'Automatique',
    power: 118,
    bodyType: 'Citadine',
    color: 'Vert mint',
    availability: 'disponible',
    tags: 'Nouveau,Électrique',
    imageUrls:
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1489515217757-5fd1be406fef,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023',
    description:
      'Citadine électrique chic avec écran 10,25 pouces et finitions premium.'
  },
  {
    slug: 'skoda-kodiaq-2021',
    brand: 'Skoda',
    model: 'Kodiaq',
    year: 2021,
    price: 32990,
    mileage: 37000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    power: 150,
    bodyType: 'SUV',
    color: 'Noir',
    availability: 'disponible',
    tags: 'Familial',
    imageUrls:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8',
    description:
      'Grand SUV 7 places avec coffre généreux et équipements de sécurité.'
  },
  {
    slug: 'nissan-qashqai-2022',
    brand: 'Nissan',
    model: 'Qashqai Tekna',
    year: 2022,
    price: 31990,
    mileage: 28000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    power: 158,
    bodyType: 'SUV',
    color: 'Blanc',
    availability: 'disponible',
    tags: 'Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023,https://images.unsplash.com/photo-1502877338535-766e1452684a',
    description:
      'SUV hybride avec écran panoramique, ProPilot et vision 360.'
  },
  {
    slug: 'honda-civic-ehev-2023',
    brand: 'Honda',
    model: 'Civic e:HEV',
    year: 2023,
    price: 34990,
    mileage: 12000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    power: 184,
    bodyType: 'Berline',
    color: 'Bleu nuit',
    availability: 'disponible',
    tags: 'Nouveau',
    imageUrls:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1542282088-72c9c27ed0cd',
    description:
      'Berline hybride avec intérieur épuré et technologie Honda Sensing.'
  },
  {
    slug: 'mazda-cx-30-2021',
    brand: 'Mazda',
    model: 'CX-30',
    year: 2021,
    price: 26990,
    mileage: 30000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 122,
    bodyType: 'SUV',
    color: 'Rouge Soul',
    availability: 'disponible',
    tags: 'Bonnes affaires',
    imageUrls:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef,https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1525609004556-c46c7d6cf023',
    description:
      'SUV compact avec finition intérieure haut de gamme et conduite dynamique.'
  },
  {
    slug: 'land-rover-range-rover-evoque-2020',
    brand: 'Land Rover',
    model: 'Range Rover Evoque',
    year: 2020,
    price: 45990,
    mileage: 38000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    power: 180,
    bodyType: 'SUV',
    color: 'Gris',
    availability: 'disponible',
    tags: 'Garantie',
    imageUrls:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1494976388531-d1058494cdd8,https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    description:
      'SUV premium avec toit panoramique, cuir perforé et traction intégrale.'
  },
  {
    slug: 'alfa-romeo-stelvio-2022',
    brand: 'Alfa Romeo',
    model: 'Stelvio Veloce',
    year: 2022,
    price: 54990,
    mileage: 20000,
    fuel: 'Essence',
    transmission: 'Automatique',
    power: 280,
    bodyType: 'SUV',
    color: 'Rouge',
    availability: 'disponible',
    tags: 'Sport',
    imageUrls:
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd,https://images.unsplash.com/photo-1502877338535-766e1452684a,https://images.unsplash.com/photo-1489515217757-5fd1be406fef',
    description:
      'SUV italien sportif avec châssis dynamique et finition Veloce.'
  }
];

async function main() {
  await prisma.vehicle.deleteMany();
  await prisma.openingHours.deleteMany();
  await prisma.lead.deleteMany();

  await prisma.vehicle.createMany({ data: vehicles });

  await prisma.openingHours.createMany({
    data: [
      { day: 'Lundi', opensAt: '09:00', closesAt: '19:00' },
      { day: 'Mardi', opensAt: '09:00', closesAt: '19:00' },
      { day: 'Mercredi', opensAt: '09:00', closesAt: '19:00' },
      { day: 'Jeudi', opensAt: '09:00', closesAt: '19:00' },
      { day: 'Vendredi', opensAt: '09:00', closesAt: '19:00' },
      { day: 'Samedi', opensAt: '10:00', closesAt: '18:00' }
    ]
  });
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
