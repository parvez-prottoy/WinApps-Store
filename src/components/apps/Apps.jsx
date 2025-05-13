import AppCard from "../shared/AppCard";

export default function Apps({ categoryName, apps }) {
  const categoryApps = apps.filter((app) => app.category === categoryName);
  return (
    <section className="mt-14">
      <h1 className="text-3xl font-bold mb-6">{categoryName} Apps</h1>
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categoryApps &&
          categoryApps.map((app) => <AppCard key={app.id} app={app} />)}
      </div>
    </section>
  );
}
