import { useEffect, useState } from "react";
import { fetchSiteContent } from "@/lib/api";

let cachedSiteContent = null;
let inflightPromise = null;
const subscribers = new Set();

const notifySubscribers = (data) => {
  subscribers.forEach((cb) => cb(data));
};

export async function loadSharedSiteContent(force = false) {
  if (cachedSiteContent && !force) {
    return cachedSiteContent;
  }
  if (!inflightPromise || force) {
    inflightPromise = fetchSiteContent()
      .then((content) => {
        if (content) {
          cachedSiteContent = content;
          notifySubscribers(content);
        }
        return content;
      })
      .catch(() => cachedSiteContent)
      .finally(() => {
        inflightPromise = null;
      });
  }
  return inflightPromise;
}

if (typeof window !== "undefined") {
  window.addEventListener("cravebite_site_content_updated", () => {
    loadSharedSiteContent(true);
  });
}

export function useSiteContent() {
  const [siteContent, setSiteContent] = useState(cachedSiteContent);

  useEffect(() => {
    let active = true;
    const listener = (data) => {
      if (active) setSiteContent(data);
    };
    subscribers.add(listener);

    loadSharedSiteContent().then((data) => {
      if (active && data) {
        setSiteContent(data);
      }
    });

    return () => {
      active = false;
      subscribers.delete(listener);
    };
  }, []);

  return siteContent;
}
