"use client";

import { useRouter } from "next/router";
import ReturnLayout from "../layout/Return";
import DisclaimerLayout from "../layout/Disclaimer";
import DisclosureLayout from "@/layout/Disclosure";
import PrivacyLayout from "../layout/Privacy";
import Layout from "../layout/Layout";
import WhiteSpace from "../layout/shared/whiteSpace";
import Custom404 from "./404";

export default function DinamicPage() {
  const router = useRouter();
  const { slug } = router.query;

  const page = (slug) => {
    switch (slug) {
      case "return-policy":
        return <ReturnLayout />;
      case "disclaimer-policy":
        return <DisclaimerLayout />;
      case "disclosure":
        return <DisclosureLayout />;
      case "privacy-policy":
        return <PrivacyLayout />;
      default:
        return <Custom404 />;
    }
  };

  return (
    <Layout>
      <WhiteSpace visible />
      {page(slug)}
      <WhiteSpace visible />
    </Layout>
  );
}
