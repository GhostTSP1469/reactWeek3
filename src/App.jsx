import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Layout from "./Layout/Layout";
import Home from "./components/Home";
import About from "./components/About";

const ProductById = lazy(() => import("./components/ProductById"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />

          <Route
            path="info"
            element={
              <Suspense fallback={"loading..."}>
                <About />
              </Suspense>
            }
          />

          <Route
            path="product/:productId"
            element={
              <Suspense fallback={"loading..."}>
                <ProductById />
              </Suspense>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}