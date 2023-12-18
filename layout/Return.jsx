"use client";

import { Container } from "@mui/material";
import { NextSeo } from "next-seo";

export default function ReturnLayout() {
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
        title="Fulldealsusa.com | Return Policy"
        description="Return Policy - fulldealsusa.com"
        openGraph={{
          siteName: "Fulldealsusa",
          type: "page",
          url: "https://www.fulldealsusa.com/returnpolicy",
          title: "fulldealsusa.com | Return Policy",
          description: "Return Policy - fulldealsusa.com",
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
        <h1>Return Policy</h1>
        <div style={styles.justify}>
          <h2>Amazon.com</h2>
          <p>
            Items shipped from Amazon.com, including Amazon Warehouse, can be
            returned within 30 days of delivery, with some exceptions: Items
            that Can’t be Returned Amazon.com doesn’t accept returns of the
            following items: Computer laptops, desktops, and Kindles more than
            30 days after delivery Items classified as hazardous materials or
            that use flammable liquids or gases (contact the manufacturer
            directly for service, warranty, return, and refund information) Any
            product missing the serial number or UPC Downloadable software
            products Online subscriptions after they have been accessed Gift
            cards (except as required by law) Prepaid game cards (World of
            Warcraft, Xbox 360 Live, Wii Points, etc.) Some jewelry orders Some
            health and personal care orders Grocery products Open software Items
            with special shipping restrictions Live insects For more information
            visit
            https://www.amazon.com/gp/help/customer/display.html/?nodeId=GMZNGRA9B5PCJB5F
            https://www.amazon.com/gp/help/customer/display.html?nodeId=GKM69DUUYKQWKWX7
            While most sellers offer a returns policy equivalent to Amazon’s,
            some seller returns policies may vary. If the seller’s listing is
            eligible for Amazon Prime, it will be subject to the same return
            policies as items fulfilled by Amazon.com that are outlined on this
            page. For more information about returning to third-party sellers
            https://www.amazon.com/gp/help/customer/display.html?nodeId=G38BHJQ25PNCLUBU
          </p>

          <h2>Walmart.com</h2>
          <p>
            Walmart.com Returns are available for nearly everything Walmart
            sells. Your purchase history on Walmart.com displays the latest
            eligible date for a return or replacement, however, we recommend
            keeping track of all manufacturer packaging and your receipt for a
            minimum of 90 days after purchase. Items purchased from dealers or
            resellers and not Walmart or Walmart.com directly aren’t eligible
            for return, refund, or exchange. Returning items purchased on
            Walmart.com Items sold and shipped by Walmart can be returned or
            replaced, when available, by mail within 90 days of receipt.
          </p>

          <h2>Ebay.com</h2>
          <p>
            How It Works 1. Start your return In My eBay, find the item under
            Purchase history, then in More actions, choose Return this item. 2.
            Select your reason Depending on the seller’s return policy, we may
            put you in touch with them directly. 3. Ship it back You’ll be
            issued a packing slip and shipping label. Pack the item and ship it.
            Quick Tips Check the listing’s return policy before making your
            purchase. Be sure to note shipping deadlines and whether an item can
            be returned for refund, replacement, or exchange. Return the item in
            the same condition you received it in — pack it well. Learn more
            about the item condition policy. We work hard to make returns
            smooth. For those rare cases when they don’t go that way, the eBay
            Money Back Guarantee may help. Get the item you ordered or your
            money back—guaranteed. https://pages.ebay.com/returns/#how_it_works
          </p>
        </div>
      </Container>
    </div>
  );
}
