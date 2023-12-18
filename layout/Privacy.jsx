"use client";

import { Container } from "@mui/material";
import { NextSeo } from "next-seo";

export default function PrivacyLayout() {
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
        title="Fulldealsusa.com | Privacy Policy"
        description="Privacy Policy - fulldealsusa.com"
        openGraph={{
          siteName: "Fulldealsusa",
          type: "page",
          url: "https://www.fulldealsusa.com/privacypolicy",
          title: "fulldealsusa.com | Privacy Policy",
          description: "Privacy Policy - fulldealsusa.com",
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
        <h1>Privacy Policy</h1>
        <h2>Fulldealsusa.com</h2>
        <div style={styles.justify}>
          <p>
            If you require any more information or have any questions about our
            privacy policy, please feel free to contact us by email
          </p>
          <p>
            at fulldealsusa@gmail.com At www.fulldealsusa.com, the privacy of
            our visitors is of extreme importance to us. This privacy policy
            document outlines the types of personal information is received and
            collected by www.fulldealsusa.com and how it is used.
          </p>
          <p>
            Log Files Like many other Web sites, www.fulldealsusa.com makes use
            of log files. The information inside the log files includes internet
            protocol ( IP ) addresses, type of browser, Internet Service
            Provider ( ISP ), date/time stamp, referring/exit pages, and number
            of clicks to analyze trends, administer the site, track user’s
            movement around the site, and gather demographic information. IP
            addresses and other such information are not linked to any
            information that is personally identifiable.
          </p>
          <p>
            Cookies and Web Beacons www.fulldealsusa.com does not use cookies.
          </p>
          <p>
            DoubleClick DART Cookie Google, as a third-party vendor, uses
            cookies to serve ads on www.fulldealsusa.com. Google’s use of the
            DART cookie enables it to serve ads to users based on their visit to
            www.fulldealsusa.com and other sites on the Internet.
          </p>
          <p>
            Users may opt-out of the use of the DART cookie by visiting the
            Google ad and content network privacy policy at the following URL –
            http://www.google.com/privacy_ads.html
          </p>
          <p>
            Some of our advertising partners may use cookies and web beacons on
            our site. Our advertising partners include …. Google Adsense
          </p>
          <p>
            These third-party ad servers or ad networks use technology to the
            advertisements and links that appear on www.fulldealsusa.com send
            directly to your browsers. They automatically receive your IP
            address when this occurs. Other technologies ( such as cookies,
            JavaScript, or Web Beacons ) may also be used by the third-party ad
            networks to measure the effectiveness of their advertisements and/or
            to personalize the advertising content that you see.
          </p>
          <p>
            www.fulldealsusa.com has no access to or control over these cookies
            that are used by third-party advertisers.
          </p>
          <p>
            You should consult the respective privacy policies of these
            third-party ad servers for more detailed information on their
            practices as well as for instructions about how to opt out of
            certain practices. www.fulldealsusa.com’s privacy policy does not
            apply to, and we cannot control the activities of, such other
            advertisers or websites.
          </p>
          <p>
            If you wish to disable cookies, you may do so through your
            individual browser options. More detailed information about cookie
            management with specific web browsers can be found at the browsers’
            respective websites.
          </p>
          <p>
            Compliance with children’s online privacy protection act Protecting
            the privacy of the very young is especially important. For that
            reason, we never collect or maintain information at our Site from
            those we actually know are under 13, and no part of our website is
            structured to attract anyone under 13. Your acceptance of these
            terms By using this Site, you signify your acceptance of this
            policy. If you do not agree to this policy, please do not use our
            Site. Your continued use of the Site following the posting of
            changes to this policy will be deemed your acceptance of those
            changes.
          </p>
        </div>
      </Container>
    </div>
  );
}
