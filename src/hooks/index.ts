"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollRestoration() {
  const [restoreScroll, setRestoreScroll] = useState(false);

  useEffect(() => {
    const savedPosition = sessionStorage.getItem("scroll_position");
    if (savedPosition) {
      const parsed = parseInt(savedPosition, 10);
      if (!isNaN(parsed) && parsed > 0) {
        window.scrollTo(0, parsed);
        sessionStorage.removeItem("scroll_position");
      }
    }
  }, []);

  useEffect(() => {
    const handleBeforeNavigate = () => {
      sessionStorage.setItem("scroll_position", String(window.scrollY));
    };

    window.addEventListener("before navigating", handleBeforeNavigate);
    return () => window.removeEventListener("before navigating", handleBeforeNavigate);
  }, []);

  return restoreScroll;
}

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

interface UseHomePageDataOptions {
  skipInitialDelay?: boolean;
  enabled?: boolean;
}

export function useHomePageData({ skipInitialDelay = false, enabled = true }: UseHomePageDataOptions = {}) {
  const [data, setData] = useState({ loaded: false });
  const [fetchStatus, setFetchStatus] = useState("idle");

  useEffect(() => {
    if (!enabled) return;

    const loadData = async () => {
      setFetchStatus("fetching");
      await new Promise((resolve) => setTimeout(resolve, skipInitialDelay ? 100 : 800));
      setData({ loaded: true });
      setFetchStatus("success");
    };

    loadData();
  }, [enabled, skipInitialDelay]);

  return { data, fetchStatus };
}

export function useSearchAutocomplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ tours: unknown[]; destinations: unknown[]; total: number }>({
    tours: [],
    destinations: [],
    total: 0
  });
  const [isLoading, setIsLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults({ tours: [], destinations: [], total: 0 });
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }

    abortRef.current = new AbortController();

    const searchTours = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 200));
      setResults({ tours: [], destinations: [], total: 0 });
      setIsLoading(false);
    };

    searchTours();
  }, [query]);

  return { query, setQuery, results, isLoading };
}

export function useVisitorCountry() {
  const [country, setCountry] = useState("Ghana");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const detectCountry = async () => {
      try {
        setCountry("Ghana");
      } finally {
        setLoading(false);
      }
    };
    detectCountry();
  }, []);

  return { country, loading };
}