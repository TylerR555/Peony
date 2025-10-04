import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Nav } from "./components";
import {
  AboutUs,
  AllProducts,
  ContactUs,
  Footer,
  Hero,
  PopularProducts,
  Services,
  SpecialOffer,
  Subscribe,
  SuperQuality,
  ProductDetail,
  Checkout,
} from "./sections";
import ErrorBoundary from "./components/ErrorBoundary";
import { Suspense } from "react";
import Loading from "./components/Loading";

const Home = () => (
  <div style={{ marginLeft: '100px', marginRight: '100px', marginBottom: '100px' }}>
    <section className="padding-t">
      <Hero />
    </section>
    <section className="padding">
      <PopularProducts />
    </section>
    <section className="">
      <SuperQuality />
    </section>
    <section className="padding">
      <Services />
    </section>
    <section className="padding">
      <SpecialOffer />
    </section>
    {/* <section className="bg-pale-blue">
      <CustomerReviews />
    </section> */}
    <section className="w-full py-16 padding-x sm:py-32" style={{ backgroundColor: '#ecffe7' }}>
      <Subscribe />
    </section>
  </div>
);

const Products = () => (
  <section className="padding">
    <AllProducts />
  </section>
);

const App = () => {
  return (
    <Router>
      <ErrorBoundary>
        <main className="relative">
          <Nav />
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/products/:name" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </Suspense>
          <section className="pb-8 bg-black padding-x padding-t">
            <Footer />
          </section>
        </main>
      </ErrorBoundary>
    </Router>
  );
};

export default App;
