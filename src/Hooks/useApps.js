import axios from "axios";
import { useEffect, useState } from "react";

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    axios("/appsData.json")
      .then((response) => {
        setTimeout(() => {
          setApps(response.data);
          setLoading(false);
        }, 500);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { apps, loading, error };
};

export default useApps;
