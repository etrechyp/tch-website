"use client";

import NavHeader from "./shared/header";
import NavFooter from "./shared/footer";

export default function Layout({ children }) {
  return (
    <div>
      <NavHeader />
      {children}
      <NavFooter />
    </div>
  );
}
