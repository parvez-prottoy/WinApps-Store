import { use, useEffect, useState } from "react";

import AppsContext from "../../context/AppsContext";
import AppCard from "../shared/AppCard";
export default function TrendingApps() {
  const { apps } = use(AppsContext);
  const [loading, setLoading] = useState(true);
  const [trendingApps, setTrendingApps] = useState([]);
  useEffect(() => {
    const trending = apps
      .filter((app) => app.rating > 4)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
    setTrendingApps(trending);
    setLoading(false);
  }, [apps]);
  return (
    <section className="bg-primary-300 p-10 rounded-md mt-14">
      <h1 className="text-3xl font-bold">Trending Apps</h1>
      <hr className="my-6 text-gray-400" />
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-8">
        {loading && <p>Loading...</p>}
        {!loading &&
          trendingApps.map((app) => <AppCard key={app.id} app={app} />)}
      </div>
    </section>
  );
}
