"use client";

import { Container } from "@mui/material";
import { NextSeo } from "next-seo";

export default function DisclaimerLayout() {
  const styles = {
    justify: {
      textAlign: "justify",
      fontSize: "14px",
      color: "#555",
      fontFamily: "Arial, Helvetica, sans-serif",
    },
  };

  return (
    <div>
      <NextSeo
        title="Fulldealsusa.com | Disclaimer Policy"
        description="Disclaimer Policy - fulldealsusa.com"
        openGraph={{
          siteName: "Fulldealsusa",
          type: "page",
          url: "https://www.fulldealsusa.com/disclaimerpolicy",
          title: "fulldealsusa.com | Disclaimer Policy",
          description: "Disclaimer Policy - fulldealsusa.com",
          images: [
            {
              url: "/logo.png",
              width: 300,
              height: 300,
              alt: "fulldealsusa.com",
              type: "image/png",
            },
          ],
        }}
      />
      <Container maxWidth="sm">
        <h1>Disclaimer Policy</h1>
        <div style={styles.justify}>
          <p>
            This blog contains links to other websites. All external links
            contain content which is not endorsed or controlled by this blog.
            All information that you submit on other websites is done so at your
            own risk. We encourage you to read the “Privacy Policy” of each
            website you visit before submitting any information in order to get
            a free sample or take advantage of a promotion. We can not make any
            guarantees that you will receive any of the free samples that you
            request, because all free sample offers are made by other entities
            and companies. We do not mail out free samples ourselves. We just
            find the offers and posts on this website.
          </p>

          <p>
            We do not guarantee the accuracy of the information we present
            simply because it is impossible for us to keep up with thousands of
            previously published posts on a daily basis. We welcome your
            feedback and your assistance in updating the information we present.
            We will correct any errors as we discover them or as they are
            brought to our attention.
          </p>

          <p>
            Contacting us <br /> If you have any questions about this Disclaimer
            Policy, the practices of this site, or your dealings with this site,
            please contact us. This document was last updated on December 5,
            2021
          </p>
        </div>
      </Container>
    </div>
  );
}
