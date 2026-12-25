/*
  ETHAN Apparel Group — Hero Product Focus View data
  ---------------------------------------------------------------------------
  Edit ONLY this file to add or update specs for the 5 hero garments.
  RULES:
  - Any field left empty ("") or empty array ([]) is automatically HIDDEN
    in the Focus View drawer — nothing is invented or shown blank.
  - Shared factory facts (MOQ, sample/bulk timing) match the live site.
  - quoteCategory must match a radio value in #quoteForm:
      "Streetwear" | "Sportswear & Uniforms" | "Leather Garments" | "Workwear" | "Not sure yet"
*/
window.HERO_PRODUCTS = [
  {
    src: "/cutouts/01-graffiti-longsleeve.webp",
    name: "Graphic Longsleeve",
    about: "Loud collage artwork with flame sleeves, made to stand out in any drop.",
    quoteCategory: "Streetwear",
    fabric: "",
    gsm: "",
    techniques: ["Screen print", "DTG", "Custom neck label"],
    sizes: "",
    moq: "30 pcs / design",
    sampleTime: "7–10 days",
    bulkTime: "7–14 days after approval",
    hotspots: [
      { x: 49, y: 23, label: "Ribbed collar", note: "" },
      { x: 50, y: 47, label: "Front graphic", note: "" },
      { x: 18, y: 60, label: "Sleeve print", note: "" },
      { x: 49, y: 68, label: "Hem finish", note: "" }
    ]
  },
  {
    src: "/cutouts/02-loaded-tee.webp",
    name: "Oversized Graphic Tee",
    about: "Boxy fit with a huge statement graphic front and centre.",
    quoteCategory: "Streetwear",
    fabric: "",
    gsm: "",
    techniques: ["Screen print", "Puff print", "Vintage wash"],
    sizes: "",
    moq: "30 pcs / design",
    sampleTime: "7–10 days",
    bulkTime: "7–14 days after approval",
    hotspots: [
      { x: 49, y: 25, label: "Mock collar", note: "" },
      { x: 20, y: 37, label: "Drop shoulder", note: "" },
      { x: 51, y: 63, label: "Chest artwork", note: "" }
    ]
  },
  {
    src: "/cutouts/03-denim-shirt.webp",
    name: "Embellished Denim Shirt",
    about: "Washed denim lit up with stone crosses.",
    quoteCategory: "Streetwear",
    fabric: "",
    gsm: "",
    techniques: ["Stone setting", "Denim wash", "Custom buttons"],
    sizes: "",
    moq: "30 pcs / design",
    sampleTime: "7–10 days",
    bulkTime: "7–14 days after approval",
    hotspots: [
      { x: 49, y: 18, label: "Camp collar", note: "" },
      { x: 63, y: 48, label: "Pocket & stones", note: "" },
      { x: 50, y: 54, label: "Snap buttons", note: "" },
      { x: 32, y: 50, label: "Stonework motif", note: "" }
    ]
  },
  {
    src: "/cutouts/04-brown-jacket.webp",
    name: "Statement Jacket",
    about: "Clean zip jacket with bold chest lettering.",
    quoteCategory: "Leather Garments",
    fabric: "",
    gsm: "",
    techniques: ["Printed or applique logo", "Custom lining", "Branded zip"],
    sizes: "",
    moq: "30 pcs / design",
    sampleTime: "7–10 days",
    bulkTime: "7–14 days after approval",
    hotspots: [
      { x: 50, y: 24, label: "Folded collar", note: "" },
      { x: 50, y: 43, label: "Chest lettering", note: "" },
      { x: 50, y: 58, label: "Front zipper", note: "" },
      { x: 76, y: 76, label: "Elastic cuff", note: "" }
    ]
  },
  {
    src: "/cutouts/05-flame-jacket.webp",
    name: "Flame Jacket",
    about: "Deep tones with flame linework across body and sleeves.",
    quoteCategory: "Leather Garments",
    fabric: "",
    gsm: "",
    techniques: ["Contrast embroidery", "Custom collar and trims"],
    sizes: "",
    moq: "30 pcs / design",
    sampleTime: "7–10 days",
    bulkTime: "7–14 days after approval",
    hotspots: [
      { x: 50, y: 18, label: "Structured collar", note: "" },
      { x: 49, y: 46, label: "Center zipper", note: "" },
      { x: 28, y: 55, label: "Flame stitching", note: "" },
      { x: 18, y: 84, label: "Gathered cuff", note: "" }
    ]
  }
];
