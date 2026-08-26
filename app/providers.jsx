"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import Image from "next/image";
import { store, persistor } from "./redux/store";
import { Toaster } from "sonner";

import "./services/axios.interceptor";

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        loading={<SVInfratechLoader />}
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

function SVInfratechLoader() {
  return (
    <div className="sv-loader">

      {/* Background */}
      <div className="sv-grid" />

      <div className="sv-background-shape sv-shape-one" />
      <div className="sv-background-shape sv-shape-two" />

      {/* Main */}
      <div className="sv-loader-main">

        {/* Logo */}
        <div className="sv-logo-container">
          <div className="sv-logo-glow" />

          <Image
            src="/logo.png"
            alt="SV Infratech"
            width={185}
            height={185}
            priority
            className="sv-loader-logo"
          />
        </div>

        {/* Company */}
        <div className="sv-brand">

          <h1>
            <span className="sv-brand-sv">SV</span>{" "}
            <span className="sv-brand-infra">
              INFRATECH
            </span>
          </h1>

          <div className="sv-brand-divider">
            <span />
            <span />
            <span />
          </div>

        </div>

        {/* Loading */}
        <div className="sv-loading-area">

          <div className="sv-loading-header">
            <span>Loading</span>

            <span className="sv-loading-dots">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="sv-progress">
            <div className="sv-progress-background" />

            <div className="sv-progress-active">
              <span />
            </div>
          </div>

        </div>

        {/* Bottom text */}
        <p className="sv-loader-caption">
          BUILDING BETTER • BUILDING TOGETHER
        </p>

      </div>

    </div>
  );
}