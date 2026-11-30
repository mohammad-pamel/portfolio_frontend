export interface Testimonial {
  id: string;
  clientName: string;
  clientPosition: string | null;
  company: string | null;
  clientImage: string | null;
  message: string;
  rating: number | null;
  isFeatured: boolean;
}
