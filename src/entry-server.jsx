import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import * as HelmetAsync from "react-helmet-async";
import App from "./App.jsx";
import { CITIES, services } from "./data/siteData.js";

const HelmetProvider =
  HelmetAsync.HelmetProvider || HelmetAsync.default?.HelmetProvider;

export function getRoutes() {
  const routes = ["/", "/services", "/contact", "/about"];

  // 1. Base service detail routes (/service/:slug)
  for (const service of services) {
    routes.push(`/service/${service.slug}`);
  }

  // 2. City routes + city-specific service routes
  const citySlugs = Object.keys(CITIES).filter(
    (slug) => slug.toLowerCase() !== "default",
  );

  for (const city of citySlugs) {
    routes.push(`/${city}`);
    routes.push(`/${city}/services`);
    routes.push(`/${city}/contact`);
    routes.push(`/${city}/about`);

    for (const service of services) {
      routes.push(`/${city}/service/${service.slug}`);
    }
  }

  return routes;
}

export function render(url) {
  const helmetContext = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );

  const { helmet } = helmetContext;

  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ].join("\n    ")
    : "";

  return { html, head };
}
