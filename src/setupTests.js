import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;

globalThis.__IMPORT_META_ENV__ = {
  VITE_API_BASE_URL: "https://jsonplaceholder.typicode.com",
};
