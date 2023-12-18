import Product from "../../models/product.model";

export default async function handler(req, res) {
    const { method, query } = req;
    const { keyword, store, category, pageNumber, pageSize, active } = query;
    pageNumber ? pageNumber : 1
    pageSize ? pageSize : 24

    switch (method) {
        case "GET":
            try {
                let filter = {};
                active === "true" && active !== undefined ? filter['isActive'] = true : ""

                typeof keyword === 'string' && keyword !== undefined ? filter.name = { $regex: keyword, $options: "i" } : ""

                typeof store === 'string' && store !== undefined ? filter["store_details.name"] = { $regex: store, $options: "i" } : ""

                typeof category === 'string' && category !== undefined ? filter["category_details.name"] = { $regex: category, $options: "i" } : ""

                const aggregation = [
                    {
                        $lookup: {
                            from: "stores",
                            localField: "store",
                            foreignField: "_id",
                            as: "store_details",
                        },
                    },
                    {
                        $lookup: {
                            from: "categories",
                            localField: "category",
                            foreignField: "_id",
                            as: "category_details",
                        },
                    },
                    { $match: filter },
                    { $sort: { createdAt: -1 } },
                    { $skip: (Number(pageNumber) - 1) * Number(pageSize) },
                    { $limit: Number(pageSize) * 1 }
                ];

                const data = await Product.aggregate(aggregation)

                return res.status(200).json({ success: true, total: data.length, page: pageNumber, data });
            } catch (err) {
                return res.status(500).json({ success: false, message: "Error en la búsqueda", err });
            }
        default:
            return res.status(500).json({ success: false, message: "Not method provide" })
    }
}
