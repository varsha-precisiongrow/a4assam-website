import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";

import useSchemaMarkup from "./useSchemaMarkup";

const SchemaInjector = () => {

  const location = useLocation();

  const [schemaType, setSchemaType] = useState(null);

  const [schemaData, setSchemaData] = useState({});

  useEffect(() => {

    const path = location.pathname;

    let type = null;

    let data = {};

    /* ================= HOME ================= */

    if (path === "/") {

      type = "HomePage";
    }

    /* ================= ABOUT MAIN ================= */

    else if (path === "/about-us") {

      type = "AboutPage";
    }

    /* ================= ABOUT SUB PAGE ================= */

    else if (path.startsWith("/about-us/")) {

      const slug = path.replace("/about-us/", "");

      const formattedTitle =
        slug
          .replace(/-/g, " ")
          .replace(/\b\w/g, c => c.toUpperCase());

      type = "BlogPage";

      data = {

        slug,

        title: formattedTitle,

        url:
          `https://a4assam.com/about-us/${slug}`,

        metaDescription:
          `Explore ${formattedTitle} and discover Assam culture, tourism, festivals, history, heritage, and traditions with A4Assam.`,
      };
    }

    /* ================= BUSINESS SUB PAGE ================= */

    else if (path.startsWith("/business/")) {

      const slug = path.replace("/business/", "");

      const formattedTitle =
        slug
          .replace(/-/g, " ")
          .replace(/\b\w/g, c => c.toUpperCase());

      type = "BusinessPage";

      data = {

        slug,

        title: formattedTitle,

        url:
          `https://a4assam.com/business/${slug}`,

        description:
          `Explore ${formattedTitle} business opportunities, investments, startups, industries, and economic development in Assam.`,
      };
    }

    /* ================= GOVERNMENT ================= */

    else if (path === "/governments/sectors") {

      type = "SectorsPage";
    }

    else if (path === "/governments/whoiswho") {

      type = "WhoIsWhoPage";
    }

    /* ================= SERVICES ================= */

    else if (path === "/services/what-to-buy") {

      type = "WhatToBuyPage";
    }

    else if (path === "/services/health-welfare") {

      type = "HealthWelfarePage";
    }

    /* ================= CONTACT ================= */

    else if (path === "/contact-us") {

      type = "ContactPage";
    }

    setSchemaType(type);

    setSchemaData(data);

  }, [location.pathname]);

  useSchemaMarkup(schemaType, schemaData);

  return null;
};

export default SchemaInjector;