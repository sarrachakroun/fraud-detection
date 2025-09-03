import { useCallback, useState } from "react";
import { API_URL } from "../constants/api";

export const useTransactions = () => {
  const [cdrRecords, setCdrRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCDRRecords = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/calls`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      // Tri numérique correct
      const sortedData = data.slice().sort((a, b) => Number(a.id) - Number(b.id));
      setCdrRecords(sortedData);
    } catch (error) {
      console.error("Error fetching CDR records:", error);
      setCdrRecords([]);
    }
  }, []);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetchCDRRecords();
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchCDRRecords]);

  return { cdrRecords, isLoading, loadData };
};
