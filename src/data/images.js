// Unsplash stock photos. Swap these for the salon's own photos before going live.
const photo = (id, width = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

export const images = {
  hero: photo('1781450090585-1a511b7066d9', 1100),
  about: photo('1633681926022-84c23e8cb2d6', 1100),
  hair: photo('1580618672591-eb180b1a973f'),
  facial: photo('1570172619644-dfd03ed5d881'),
  bridal: photo('1549236177-77e8271c34b6'),
  threading: photo('1790244342917-b08f24662dde'),
  waxing: photo('1696192410531-dc179772a0e8'),
  nails: photo('1632345031435-8727f6897d53'),
  makeup: photo('1709477542149-f4e0e21d590b'),
  skin: photo('1616394584738-fc6e612e71b9'),
};

export const gallery = [
  { title: 'Bridal Makeup', src: photo('1629326017926-9cad9c909196', 1400) },
  { title: 'Hair Styling', src: photo('1774660810725-fb04e002003d', 1400) },
  { title: 'Facial Treatments', src: photo('1761718210055-e83ca7e2c9ad', 1400) },
  { title: 'Nail Art', src: photo('1700760934166-4c766d708139', 1400) },
  { title: 'Salon Interior', src: photo('1633681926022-84c23e8cb2d6', 1400) },
  { title: 'Beauty Treatments', src: photo('1783013951101-2d9ed3eac234', 1400) },
];
