export type ArtKind = "burger" | "fries" | "shake" | "drink";

export function artKindForCategory(categoryName: string): ArtKind {
  switch (categoryName) {
    case "Smash Burgers":
      return "burger";
    case "Smashed Sides":
      return "fries";
    case "Smashed Shakes":
      return "shake";
    default:
      return "drink";
  }
}
