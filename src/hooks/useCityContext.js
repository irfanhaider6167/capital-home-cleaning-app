import { useLocation } from "react-router-dom";
import { CITIES } from "../data/siteData";

export function useCityContext() {
  const { pathname } = useLocation();
  const firstSegment = pathname.split("/")[1]?.toLowerCase();

  if (firstSegment && CITIES[firstSegment] && firstSegment !== "default") {
    return {
      city: CITIES[firstSegment],
      basePath: `/${firstSegment}`,
      isCitySpecific: true,
    };
  }

  return {
    city: CITIES.default,
    basePath: "",
    isCitySpecific: false,
  };
}
