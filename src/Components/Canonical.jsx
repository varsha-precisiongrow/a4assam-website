
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const Canonical = () => {
  const location = useLocation();
  let canonicalPath = location.pathname;

  // Normalize /index.html and /index.php to root
  if (canonicalPath === "/index.html" || canonicalPath === "/index.php") {
    canonicalPath = "/";
  }

  // Remove trailing slash (except for root)
  if (canonicalPath !== "/" && canonicalPath.endsWith("/")) {
    canonicalPath = canonicalPath.slice(0, -1);
  }

  // Construct canonical URL
  const domain = "https://a4assam.com"; // Change this to your main domain
  const canonicalUrl = `${domain}${canonicalPath}`.toLowerCase();

  return (
    <Helmet>
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

    </Helmet>
  );
};

export default Canonical;
