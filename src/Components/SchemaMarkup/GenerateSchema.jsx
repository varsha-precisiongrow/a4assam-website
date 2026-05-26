export const GenerateSchema = (type, data = {}) => {

  const commonProvider = {
    "@type": "Organization",

    name: "A4Assam",

    url: "https://a4assam.com/",

    logo: {
      "@type": "ImageObject",

      url: "https://a4assam.com/assets/assam4-logo-DphptJBy.png",

      width: 300,

      height: 80,
    },

    sameAs: [
      "https://www.facebook.com/profile.php?id=61579275965804",
      "https://www.linkedin.com/company/acteast/",
      "https://x.com/ActEast_vision",
      "https://www.youtube.com/@ActEast",
      "https://www.instagram.com/act.east/",
    ],
  };

  switch (type) {

    /* ================= HOME ================= */

    case "HomePage":

      return {
        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "WebSite",

            name: "A4Assam",

            url: "https://a4assam.com/",

            description:
              "Explore Assam culture, tourism, festivals, tea gardens, food, wildlife, history, heritage, and famous destinations.",

            publisher: commonProvider,

            potentialAction: {
              "@type": "SearchAction",

              target:
                "https://a4assam.com/search?q={search_term_string}",

              "query-input":
                "required name=search_term_string",
            },
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [
              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },
            ],
          },
        ],
      };

    /* ================= ABOUT MAIN ================= */

    case "AboutPage":

      return {
        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "AboutPage",

            name: "About A4Assam",

            url: "https://a4assam.com/about-us",

            description:
              "Learn about Assam culture, tourism, tea gardens, wildlife, festivals, and heritage with A4Assam.",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "About",

                item: "https://a4assam.com/about-us",
              },
            ],
          },
        ],
      };

    /* ================= ABOUT SUB PAGE ================= */

    case "BlogPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "Article",

            headline: data.title,

            name: data.title,

            url: data.url,

            description: data.metaDescription,

            image:
              data.imageURL ||
              "https://a4assam.com/assets/assam4-logo-DphptJBy.png",

            author: {
              "@type": "Organization",

              name: "A4Assam",
            },

            publisher: commonProvider,

            mainEntityOfPage: {
              "@type": "WebPage",

              "@id": data.url,
            },

            datePublished:
              data.datePublished || "2026-01-01",

            dateModified:
              data.dateModified || "2026-01-01",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "About",

                item: "https://a4assam.com/about-us",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: data.title,

                item: data.url,
              },
            ],
          },
        ],
      };

    /* ================= BUSINESS ================= */

    case "BusinessPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "WebPage",

            name: data.title,

            url: data.url,

            description:
              data.description,

            image:
              "https://a4assam.com/assets/assam4-logo-DphptJBy.png",

            publisher: commonProvider,
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Business",

                item: "https://a4assam.com/business",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: data.title,

                item: data.url,
              },
            ],
          },
        ],
      };

    /* ================= SECTORS ================= */

    case "SectorsPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "WebPage",

            name: "Government Sectors Assam",

            url:
              "https://a4assam.com/governments/sectors",

            description:
              "Explore Assam government sectors, departments, development, and public services.",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Government",

                item:
                  "https://a4assam.com/governments/sectors",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: "Sectors",

                item:
                  "https://a4assam.com/governments/sectors",
              },
            ],
          },
        ],
      };

    /* ================= WHO IS WHO ================= */

    case "WhoIsWhoPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "WebPage",

            name: "Who Is Who Assam",

            url:
              "https://a4assam.com/governments/whoiswho",

            description:
              "Find important Assam government officials, departments, and public authorities.",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Government",

                item:
                  "https://a4assam.com/governments/whoiswho",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: "Who Is Who",

                item:
                  "https://a4assam.com/governments/whoiswho",
              },
            ],
          },
        ],
      };

    /* ================= WHAT TO BUY ================= */

    case "WhatToBuyPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "ItemList",

            name: "What To Buy In Assam",

            url:
              "https://a4assam.com/services/what-to-buy",

            description:
              "Discover famous products, tea, handicrafts, silk, and traditional items to buy in Assam.",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Services",

                item:
                  "https://a4assam.com/services/what-to-buy",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: "What To Buy",

                item:
                  "https://a4assam.com/services/what-to-buy",
              },
            ],
          },
        ],
      };

    /* ================= HEALTH ================= */

    case "HealthWelfarePage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "WebPage",

            name: "Health and Welfare Assam",

            url:
              "https://a4assam.com/services/health-welfare",

            description:
              "Explore Assam health services, welfare schemes, healthcare facilities, and public support programs.",
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Services",

                item:
                  "https://a4assam.com/services/health-welfare",
              },

              {
                "@type": "ListItem",

                position: 3,

                name: "Health & Welfare",

                item:
                  "https://a4assam.com/services/health-welfare",
              },
            ],
          },
        ],
      };

    /* ================= CONTACT ================= */

    case "ContactPage":

      return {

        "@context": "https://schema.org",

        "@graph": [

          {
            "@type": "ContactPage",

            name: "Contact A4Assam",

            url: "https://a4assam.com/contact-us",

            description:
              "Contact A4Assam for tourism, culture, travel information, and collaboration related to Assam.",

            publisher: commonProvider,
          },

          {
            "@type": "BreadcrumbList",

            itemListElement: [

              {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: "https://a4assam.com/",
              },

              {
                "@type": "ListItem",

                position: 2,

                name: "Contact",

                item: "https://a4assam.com/contact-us",
              },
            ],
          },
        ],
      };

    default:
      return null;
  }
};