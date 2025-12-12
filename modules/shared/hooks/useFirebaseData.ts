import { useState, useEffect } from "react";
import FirebaseService from "../services/firebase.service";
import { RemoteConfigData } from "../types/book.types";

export const useFirebaseData = () => {
  const [data, setData] = useState<RemoteConfigData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Check if data is already loaded
    const existingData = FirebaseService.getConfigData();
    if (existingData) {
      setData(existingData);
      setLoading(false);
      return;
    }

    const initializeData = async () => {
      try {
        setLoading(true);
        await FirebaseService.initializeRemoteConfig();
        const configData = FirebaseService.getConfigData();
        setData(configData);
      } catch (err) {
        setError(err as Error);
        console.error("Error loading Firebase data:", err);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  return { data, loading, error };
};
