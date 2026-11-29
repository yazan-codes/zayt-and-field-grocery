// Existing Footer contact details, shared with the Figma Contact page.
export const primaryPhone = {
  label: "(+970) 567-311-241",
  href: "tel:+970 567 311 241",
};
export const primaryEmail = {
  label: "yzna801@gmail.com",
  href: "mailto:yzna801@gmail.com",
};

export const contactDetails = [
  {
    id: "address",
    icon: "location",
    label: "Address",
    lines: ["2715 Ash Dr. San Jose, South Dakota 83475"],
  },
  {
    id: "email",
    icon: "email",
    label: "Email",
    lines: [primaryEmail.label, "yzna801@gmail.com"],
  },
  {
    id: "phone",
    icon: "phone",
    label: "Phone",
    lines: [primaryPhone.label, "(+970) 567-311-241"],
  },
];
export const contactMap = { src: "/images/map-screenshot-02.png", alt: "Map around Matale and Alayaya, as shown in the design reference" };
