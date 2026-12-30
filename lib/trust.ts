// Company and proof details. Replace the placeholders, then set the matching flag to true.
// While a flag is false, that block shows on previews only and never on the live site.
const PREVIEW = process.env.SHOW_SAMPLES === '1';

const READY = { about: false, company: false, venues: false, testimonials: false };

export const SHOW = {
  about: READY.about || PREVIEW,
  company: READY.company || PREVIEW,
  venues: READY.venues || PREVIEW,
  testimonials: READY.testimonials || PREVIEW,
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

// logo: path under /public, e.g. '/venues/name.png'. Empty shows a placeholder mark.
export const VENUES = [
  { name: 'Sample Hotel A', logo: '' },
  { name: 'Sample Hotel B', logo: '' },
  { name: 'Sample Restaurant A', logo: '' },
  { name: 'Sample Restaurant B', logo: '' },
];

// Only real words, approved by the person named.
export const TESTIMONIALS = [1, 2, 3].map((n) => ({
  quote: `[Quote ${n}: an owner or manager\u2019s own words, approved by them.]`,
  name: '[Name]',
  role: '[Role, venue]',
}));
