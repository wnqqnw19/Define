export type UserFormData = {
  firstName: string;
  middleName?: string;
  lastName: string;
  birthDate: {
    month: string;
    day: string;
    year: string;
  };
  gender: string;
  address: {
    street: string;
    street2?: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  phone: string;
  socials: {
    twitter: string;
    tiktok: string;
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
    snapchat: string;
  };
};
