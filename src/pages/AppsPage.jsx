import { use, useEffect, useState } from "react";
import Apps from "../components/apps/Apps";
import TrendingApps from "../components/trendingApps/TrendingApps";
import AppsContext from "../context/AppsContext";
import Banner from "../components/banner/Banner";
import Testimonials from "../components/testimonials/Testimonials";

export default function AppsPage() {
  const { apps } = use(AppsContext);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const categories = [...new Set(apps.map((app) => app.category))];
    setCategories(categories);
    setLoading(false);
  }, [apps]);
  return (
    <>
      <Banner />
      <TrendingApps />
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        categories.map((category, index) => (
          <Apps key={index} categoryName={category} apps={apps} />
        ))
      )}
      <Testimonials />
    </>
  );
}
