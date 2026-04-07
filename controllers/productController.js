const Product = require("../models/productModel");
const cloudinary = require("../config/cloudinary");

//  Add Product
exports.addProduct = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let imageUrl = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
    }

    const product = new Product({
      name: req.body?.name,
      price: req.body?.price,
      category: req.body?.category,
      image: imageUrl
    });

    await product.save();

    res.json({ message: "Product Added", product });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Get All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    let imageUrl = "";

    // ??? ??? image ??? ?? ?? Cloudinary ?? upload ???
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
    }

    // update object prepare ???
    const updatedData = {
      name: req.body?.name,
      price: req.body?.price,
      category: req.body?.category,
    };

    // ??? ??? image ???? ?? ?? update ???
    if (imageUrl) {
      updatedData.image = imageUrl;
    }

    const product = await Product.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    res.json({ message: "Product Updated", product });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};