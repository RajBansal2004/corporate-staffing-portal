"use client";

import { Provider } from "react-redux";

import {
  PersistGate,
} from "redux-persist/integration/react";

import {
  store,
  persistor,
} from "./redux/store";

import { Toaster } from "sonner";

import "./services/axios.interceptor";

export default function Providers({
  children,
}) {
  return (
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        loading={
          <div className="h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        {children}
      </PersistGate>

      <Toaster
        richColors
        position="top-right"
      />
    </Provider>
  );
}