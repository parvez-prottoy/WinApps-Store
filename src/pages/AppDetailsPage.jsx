import { use, useEffect, useState } from "react";
import AppsContext from "../context/AppsContext";
import { useParams } from "react-router";
import AppDetail from "../components/appDetail/AppDetail";

export default function AppDetailsPage() {
  const { apps, isLoading } = use(AppsContext);
  const { appName } = useParams();
  const [app, setApp] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const app = apps.find((app) => app.name === appName);
    setApp(app);
    setLoading(false);
  }, [apps, appName]);
  return (
    <section className="mt-14">
      {loading && isLoading && <h1>Loading...</h1>}
      {!loading && !isLoading && <AppDetail app={app} />}
    </section>
  );
}
