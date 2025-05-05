import { useEffect, useState } from "react";
import AppsContext from "../context/AppsContext";

export default function AppsProvider({ children }) {
  const [apps, seApps] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const response = await fetch("/apps.json");
        const data = await response.json();
        seApps(data);
        setLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchApps();
  }, []);
  return (
    <AppsContext.Provider value={{ apps, loading }}>
      {children}
    </AppsContext.Provider>
  );
}
