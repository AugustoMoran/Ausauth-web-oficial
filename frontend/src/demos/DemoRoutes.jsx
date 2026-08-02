import React, { lazy } from 'react';
import { Route } from 'react-router-dom';
import DemoLayout from './layouts/DemoLayout';
import { DemoCartProvider } from './context/DemoCartContext';

const DemosIndex = lazy(() => import('./pages/DemosIndex'));
const EcommerceHome = lazy(() => import('./pages/ecommerce/EcommerceHome'));
const EcommerceProductDetail = lazy(() => import('./pages/ecommerce/EcommerceProductDetail'));
const EcommerceCart = lazy(() => import('./pages/ecommerce/EcommerceCart'));
const EcommerceCheckout = lazy(() => import('./pages/ecommerce/EcommerceCheckout'));
const EcommerceAdmin = lazy(() => import('./pages/ecommerce/EcommerceAdmin'));
const RestaurantHome = lazy(() => import('./pages/restaurant/RestaurantHome'));
const RealestateHome = lazy(() => import('./pages/realestate/RealestateHome'));
const SalonHome = lazy(() => import('./pages/salon/SalonHome'));
const GymHome = lazy(() => import('./pages/gym/GymHome'));

const EcommerceWrapper = ({ children }) => (
  <DemoCartProvider>{children}</DemoCartProvider>
);

export const demoRoutes = [
  <Route key="demos-index" path="/demos" element={<DemosIndex />} />,

  <Route key="ecommerce" path="/demos/ecommerce" element={<DemoLayout demoId="ecommerce" />}>
    <Route index element={<EcommerceWrapper><EcommerceHome /></EcommerceWrapper>} />
    <Route path="producto/:id" element={<EcommerceWrapper><EcommerceProductDetail /></EcommerceWrapper>} />
    <Route path="carrito" element={<EcommerceWrapper><EcommerceCart /></EcommerceWrapper>} />
    <Route path="checkout" element={<EcommerceWrapper><EcommerceCheckout /></EcommerceWrapper>} />
    <Route path="admin" element={<EcommerceAdmin />} />
  </Route>,

  <Route key="restaurant" path="/demos/restaurant" element={<DemoLayout demoId="restaurant" />}>
    <Route index element={<RestaurantHome />} />
  </Route>,

  <Route key="realestate" path="/demos/realestate" element={<DemoLayout demoId="realestate" />}>
    <Route index element={<RealestateHome />} />
  </Route>,

  <Route key="salon" path="/demos/salon" element={<DemoLayout demoId="salon" />}>
    <Route index element={<SalonHome />} />
  </Route>,

  <Route key="gym" path="/demos/gym" element={<DemoLayout demoId="gym" />}>
    <Route index element={<GymHome />} />
  </Route>,
];
