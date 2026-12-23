export type Category = {
  id: string;
  label: string;
};

export type Product = {
  id: string;
  name: string;
  imageUrl?: string;
  price?: string;
  compareAtPrice?: string;
  categoryId?: string;
  categoryName?: string;
};

// export type Banner = {
//   title: string;
//   eyebrow?: string;
//   subtitle?: string;
//   imageUrl?: string;
//   actionLabel?: string;
//   productId?: string;
// };