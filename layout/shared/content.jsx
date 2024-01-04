"use client";

import { Container, Grid, Typography } from "@mui/material";
import ProductCard from "../widgets/ProductCard";

export default function Content({ title, data, loading }) {
    const component = (data, loading) => (
        <Container fixed>
            {title ? <Typography variant="h5">{title}</Typography> : ""}
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[0]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[1]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[2]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[3]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[4]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[5]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[6]} loading={loading} />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={data[7]} loading={loading} />
                </Grid>
            </Grid>
        </Container>
    );

    if (title === "Last Updates") {
        return component(data, loading);
    } else if (title === "Amazon") {
        return component(data, loading);
    } else if (title === "Kohl's") {
        return component(data, loading);
    } else if (title === "Macy's") {
        return component(data, loading);
    } else if (title === "Walmart") {
        return component(data, loading);
    } else if (title === "Woot") {
        return component(data, loading);
    } else if (title === "All Deals") {
        return (
            <Container fixed>
                {title ? <Typography variant="h5">{title}</Typography> : ""}
                <Grid container spacing={2}>
                    {data.map((item, i) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                            <ProductCard product={item} loading={loading} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    } else if (title === "") {
        return (
            <Container fixed>
                {title ? <Typography variant="h5">{title}</Typography> : ""}
                <Grid container spacing={2}>
                    {data.map((item, i) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                            <ProductCard product={item} loading={loading} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    }
}
