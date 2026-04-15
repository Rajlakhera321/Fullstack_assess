import { productSchema } from "../models/product.js";

export const addProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, description } = req.body;

    const newProduct = await productSchema.create({
      name,
      category,
      price,
      quantity,
      description,
    });

    return res.status(200).json({
      message: "Product added successfully",
      newProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getProducts = async (req, res) => {
  try {
    const { name, category } = req.query;

    let query = {};

    if (name) {
      query.name = { $regex: name, $options: "i" };
    }

    if (category) {
      query.category = { $regex: category, $options: "i" };
    }

    const products = await productSchema.find(query);

    return res.status(200).json({
      message: "Product added successfully",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, quantity, description } = req.body;

    const exists = await productSchema.findOne({ _id: id });

    if (!exists) {
      return res.status(404).json({
        message: "Product with this id not found.",
      });
    }

    const newProduct = await productSchema.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          name: name ? name : exists.name,
          cateogry: category ? category : exists.category,
          price: price ? price : exists.price,
          quantity: quantity ? quantity : exists.quantity,
          description: description ? description : exists.description,
        },
      },
      { new: true },
    );

    return res.status(200).json({
      message: "Product updated successfully",
      newProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await productSchema.findOne({ _id: id });

    if (!exists) {
      return res.status(404).json({
        message: "Product with this id not found.",
      });
    }

    await productSchema.findOneAndDelete({ _id: id });

    return res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productSchema.findOne({ _id: id });

    if (!product) {
      return res.status(404).json({
        message: "Product with this id not found.",
      });
    }

    return res.status(200).json({
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
