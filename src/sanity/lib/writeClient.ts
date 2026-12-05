import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Серверний клієнт із правом запису. НЕ імпортувати в клієнтські компоненти.
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});