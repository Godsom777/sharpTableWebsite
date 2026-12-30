// Company and proof details. Replace the placeholders, then set the matching flag to true.
// While a flag is false, that block shows on previews only and never on the live site.
const PREVIEW = process.env.SHOW_SAMPLES === '1';

const READY = { about: false, company: false, venues: false };

export const SHOW = {
  about: READY.about || PREVIEW,
  company: READY.company || PREVIEW,
  venues: READY.venues || PREVIEW,
};

export const COMPANY = {
  name: '[Registered company name]',
  rc: 'RC [number]',
  city: 'Lagos, Nigeria',
  email: 'info@sharptable.com.ng',
};

export const PEOPLE = [
  {
    name: 'Godsom',
    role: 'Founder & CEO',
    bio: 'Background in Mathematics and Computer Science. AI product designer based in Lagos.',
    photo: '',
  },
  { name: '[Team member]', role: '[Role]', bio: '[One line on what they do.]', photo: '' },
];

export const STORY = '[Your story in two or three sentences: what you saw that made you build SharpTable.]';

export const VENUES = [
  { name: 'Sample Hotel A', type: 'Hotel', logo: '' },
  { name: 'Sample Hotel B', type: 'Hotel', logo: '' },
  { name: 'Sample Restaurant A', type: 'Restaurant', logo: '' },
  { name: 'Sample Restaurant B', type: 'Restaurant', logo: '' },
];

export const QUOTE = {
  text: '[An owner or GM\u2019s own words, approved by them.]',
  by: '[Name, role, venue]',
};
