export interface product {
  sold:                number | null;
  images:              string[];
  subcategory:         Brand[];
  ratingsQuantity:     number;
  _id:                 string;
  title:               string;
  slug:                string;
  description:         string;
  quantity:            number;
  price:               number;
  imageCover:          string;
  category:            Brand;
  brand:               Brand;
  ratingsAverage:      number;
  createdAt:           Date;
  updatedAt:           Date;
  id:                  string;
  priceAfterDiscount?: number;
  availableColors?:    any[];
}

export interface Brand {
  _id:       string;
  name:      string;
  slug:      string;
  image?:    string;
  category?: Category;
}

export interface Category {
  _id:   string;
  name:  string;
  slug:  string;
  image: string;
}

export interface Subcategory {
  _id:      string;
  name:     string;
  slug:     string;
  category: string;
}

