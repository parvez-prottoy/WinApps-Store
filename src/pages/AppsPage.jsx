import { use, useEffect, useState } from "react";
import Apps from "../components/apps/Apps";
import TrendingApps from "../components/trendingApps/TrendingApps";
import AppsContext from "../context/AppsContext";

export default function AppsPage() {
  const { apps } = use(AppsContext);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const categories = [...new Set(apps.map((app) => app.category))];
    setCategories(categories);
    setLoading(false);
  }, [apps]);
  console.log(categories);
  return (
    <>
      <TrendingApps />
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        categories.map((category, index) => (
          <Apps key={index} categoryName={category} apps={apps} />
        ))
      )}
    </>
  );
}
