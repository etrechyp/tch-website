// Importar las bibliotecas necesarias
import { Box, Grid, useMediaQuery } from "@mui/material";
import { NextSeo } from "next-seo";
import AsideSection from "@/layout/shared/aside";
import ProductID from "@/layout/ProductID";
import Layout from "../../layout/Layout";
import WhiteSpace from "../../layout/shared/whiteSpace";
import SocialMedia from "../../layout/shared/socialMedia";

// Componente ProductPage
export default function ProductPage({ product }) {
  const isMobile = useMediaQuery("(max-width: 900px)");
  const Reduce_85 = useMediaQuery("(min-width: 1300px) and (max-width: 1499px)");
  const Reduce_80 = useMediaQuery("(min-width: 1500px) and (max-width: 1699px)");
  const Reduce_75 = useMediaQuery("(min-width: 1700px) and (max-width: 1899px)");
  const Reduce_70 = useMediaQuery("(min-width: 1900px)");

  return (
    <Layout>
      {/* Asegúrate de que product exista antes de acceder a sus propiedades */}
      <NextSeo
        title={product?.name ?? "thecouponhive.com"}
        description={product?.name ?? `The Coupon Hive`}
        openGraph={{
          siteName: "The Coupon Hive",
          type: "article",
          url: `https://thecouponhive.com/p/${product?.pid}`,
          title: product?.name ?? "The Coupon Hive",
          description: product?.name ?? "the best site for deals, freebies and more...",
          images: [
            {
              url: product?.images[0] ?? "https://thecouponhive.com/isologo.png",
              width: 300,
              height: 300,
              alt: product?.name ?? "The Coupon Hive",
            },
          ],
        }}
      />
      {isMobile ? "" : <WhiteSpace visible />}
      {isMobile ? <SocialMedia /> : ""}
      <Box component={"div"} sx={{ display: "flex", justifyContent: "center" }}>
        <Grid
          container
          sx={{
            width: Reduce_85 ? "90%" : Reduce_80 ? "80%" : Reduce_75 ? "75%" : Reduce_70 ? "70%" : "100%",
          }}
          spacing={2}
        >
          <Grid item xs={12} sm={9}>
            {/* Asegúrate de que product exista antes de pasar a ProductID */}
            {product && <ProductID product={product} />}
          </Grid>
          <Grid item xs={12} sm={3}>
            <AsideSection />
          </Grid>
        </Grid>
      </Box>
      {isMobile ? "" : <WhiteSpace visible />}
      {!isMobile ? "" : <WhiteSpace visible />}
    </Layout>
  );
}

// Función para obtener datos estáticos
export async function getStaticProps({ params }) {
  try {
    const { pid } = params;

    // Obtener datos del producto basados en pid
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/product/${pid}`);
    
    // Verificar si la respuesta es exitosa (código 200)
    if (res.ok) {
      const { product } = await res.json();

      // Verificar si 'product' está presente
      if (product) {
        return { props: { product }, revalidate: 10 };
      } else {
        console.error(`Los datos del producto no fueron encontrados.`);
      }
    } else {
      console.error(`Error en la respuesta del servidor: ${res.status}`);
    }
  } catch (error) {
    console.error("Error al obtener datos del producto:", error);
  }

  // Si hay algún problema, regresa { notFound: true }
  return {
    notFound: true,
  };
}

// Función para obtener rutas estáticas
export async function getStaticPaths() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/product?getAll=true`);
    
    // Verificar si la respuesta es exitosa (código 200)
    if (res.ok) {
      const { data } = await res.json();

      // Verificar si 'data' está presente
      if (data) {
        const paths = data.map((post) => ({
          params: { pid: post.pid },
        }));

        return { paths, fallback: "blocking" };
      } else {
        console.error(`Los datos no fueron encontrados.`);
      }
    } else {
      console.error(`Error en la respuesta del servidor: ${res.status}`);
    }
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }

  // Si hay algún problema, regresa { paths: [], fallback: 'blocking' }
  return {
    paths: [],
    fallback: "blocking",
  };
}
