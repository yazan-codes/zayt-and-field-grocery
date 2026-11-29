export const promotionBanners = [
  {
    id: "sale-of-month",
    variant: "countdown",
    image: "/images/zayt-field/promo-sale-of-month.webp",
    imageAlt: "A wooden crate of seasonal vegetables on an olive green backdrop",
    eyebrow: "Best Deals",
    title: "Sale of the Month",
    detail: {
      type: "countdown",
      items: [
        { value: "00", label: "Days" },
        { value: "02", label: "Hours" },
        { value: "18", label: "Mins" },
        { value: "46", label: "Secs" },
      ],
    },
    buttonLabel: "Shop Now",
    href: "/shop",
  },
  {
    id: "low-fat-meat",
    variant: "price",
    image: "/images/zayt-field/promo-low-fat-meat.webp",
    imageAlt: "Lean beef cuts with rosemary on a dark wooden board",
    eyebrow: "85% Fat Free",
    title: "Low-Fat Meat",
    detail: {
      type: "price",
      prefix: "Started at",
      value: "$79.99",
    },
    buttonLabel: "Shop Now",
    href: "/shop",
  },
  {
    id: "fresh-fruit",
    variant: "discount",
    image: "/images/zayt-field/promo-fresh-fruit.webp",
    imageAlt: "A ceramic bowl of fresh summer fruit on a cream backdrop",
    eyebrow: "Summer Sale",
    title: "100% Fresh Fruit",
    detail: {
      type: "discount",
      prefix: "Up to",
      value: "64% OFF",
    },
    buttonLabel: "Shop Now",
    href: "/shop",
  },
 
];
