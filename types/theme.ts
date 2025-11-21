/**
 * UNIVERSAL THEME SCHEMA - THIS IS LAW - NEVER CHANGE
 * 
 * This schema is enforced across the entire application.
 * All theme data must conform to this structure.
 */

export type Theme = {
  version: "1.0.0";
  settings: {
    announcementBar: {
      enabled: boolean;
      message: string;
      link: string;
      linkText: string;
      backgroundColor: string;
      textColor: string;
    };
    header: {
      enabled: boolean;
      logo: string;
      logoUrl: string;
      logoPosition: "left" | "center" | "right";
      menuItems: string;
      backgroundColor: string;
      textColor: string;
    };
    colors: {
      primary: string;
      secondary: string;
      background: string;
      text: string;
      accent: string;
    };
    typography: {
      baseFont: string;
      headingFont: string;
      baseSize: string;
    };
    spacing: string;
    borderRadius: string;
  };
  pages: {
    home: PageSection[];
    collection: PageSection[];
    product: PageSection[];
  };
};

export type PageSection = {
  id: string;
  type:
    | "announcement_bar"
    | "hero"
    | "image_banner"
    | "rich_text"
    | "featured_collection"
    | "product_grid"
    | "carousel"
    | "newsletter"
    | "image_with_text"
    | "collage"
    | "countdown_timer";
  name: string;
  settings: Record<string, any>;
  blocks?: {
    id: string;
    type: string;
    settings: Record<string, any>;
  }[];
  order: number;
};

// Default theme for new stores
export const DEFAULT_THEME: Theme = {
  version: "1.0.0",
  settings: {
    announcementBar: {
      enabled: false,
      message: "Free shipping on orders over $50",
      link: "/collections/all",
      linkText: "Shop Now",
      backgroundColor: "#000000",
      textColor: "#ffffff",
    },
    header: {
      enabled: true,
      logo: "",
      logoUrl: "/",
      logoPosition: "left",
      menuItems: "Home, Shop, About, Contact",
      backgroundColor: "#ffffff",
      textColor: "#000000",
    },
    colors: {
      primary: "#000000",
      secondary: "#666666",
      background: "#ffffff",
      text: "#000000",
      accent: "#0070f3",
    },
    typography: {
      baseFont: "Inter, sans-serif",
      headingFont: "Inter, sans-serif",
      baseSize: "16px",
    },
    spacing: "8px",
    borderRadius: "4px",
  },
  pages: {
    home: [
      {
        id: "hero-1",
        type: "hero",
        name: "Hero Section",
        settings: {
          title: "Welcome to Our Store",
          subtitle: "Discover amazing products",
          image: "",
          ctaText: "Shop Now",
          ctaLink: "/collections/all",
        },
        order: 0,
      },
    ],
    collection: [],
    product: [],
  },
};

