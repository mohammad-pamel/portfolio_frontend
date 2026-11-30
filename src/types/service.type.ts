export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  image: string | null;
  startingPrice: string | number | null;
}
