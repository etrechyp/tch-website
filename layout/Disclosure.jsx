"use client";

import { Container } from "@mui/material";
import { NextSeo } from "next-seo";

export default function DisclosureLayout() {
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
        title="Fulldealsusa.com | Affiliate Disclosure"
        description="Affiliate Disclosure - fulldealsusa.com"
        openGraph={{
          siteName: "Fulldealsusa",
          type: "page",
          url: "https://www.fulldealsusa.com/disclosure",
          title: "fulldealsusa.com | Affiliate Disclosure",
          description: "Affiliate Disclosure - fulldealsusa.com",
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
        <h1>Affiliate Disclosure</h1>
        <div style={styles.justify}>
          <p>
            This blogs main purpose is to provide you with the best possible
            deals. Some of these deals provide affiliate commissions.
          </p>

          <p>
            This blog accepts forms of cash advertising for displaying
            advertisements, posting affiliate offers, and hosting giveaways. The
            compensation received may influence the advertising content, topics
            or posts made in this blog. That content, advertising space or post
            may not always be identified as paid or sponsored content.
          </p>

          <p>
            This blog may accept free product samples, gift cards, or cash to
            review a product or host a giveaway. This blog discloses what
            product samples, gift cards, or cash were received for a product
            review or giveaway. Opinions expressed on this blog are still that
            of the blog owner and are not edited, reviewed, or influenced by the
            paid sponsor of a product review or giveaway. The views and opinions
            expressed on this blog are purely the blog owners. If we claim or
            appear to be experts on a certain topic or product or service area,
            we will only endorse products or services that we believe, based on
            our expertise, are worthy of such endorsement. Any product claim,
            quote or other representation about a product or service should be
            verified with the manufacturer or provider.
          </p>

          <p>
            This blog does not contain any content which might present a
            conflict of interest.
          </p>

          <p>
            This blog may contain links to Facebook, but is in no way sponsored,
            endorsed, or administered by, or associated with Facebook. Facebook
            is completely released of all liability by each entrant of
            Sweepstakes hosted on this blog.
          </p>

          <p>
            This blog may contain links to Pinterest, but is in no way
            sponsored, endorsed, or administered by, or associated with
            Pinterest. Pinterest is completely released of all liability by each
            entrant of Sweepstakes hosted on this blog.
          </p>

          <p>Affiliate Relationship</p>

          <p>
            We will be paid by select companies if you should decide to purchase
            their products. We do not post items simply for an affiliate
            commissions.
          </p>

          <p>
            We are a participant in the Amazon Services LLC Associates Program,
            an affiliate advertising program designed to provide a means for us
            to earn fees by linking to Amazon.com and affiliated sites.
          </p>

          <p>
            We strongly believe in honesty of relationship, opinion and
            identity.
          </p>

          <p>Sponsored Article Content</p>

          <p>
            We may be compensated to provide opinion on products, services,
            websites and various other topics. Even though the we may receive
            compensation for posts or advertisements, we will always give our
            honest opinions, findings, beliefs, or experiences on those topics
            or products. We have turned down many sponsored opportunities due to
            conflict of interest. Any sponsored articles will be clearly marked
            as sponsored written articles at the end of each article.
          </p>

          <p>Our Views Alone</p>

          <p>
            All views and opinions expressed on this blog are purely our own.
            Any product claim, statistic, quote or other representation about a
            product or service should be verified with the manufacturer,
            provider or party in question.
          </p>

          <p>Contacting us</p>

          <p>
            If you have any questions about this Disclosure Policy, the
            practices of this site, or your dealings with this site, please
            contact us.
          </p>
        </div>
      </Container>
    </div>
  );
}
