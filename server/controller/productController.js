const db = require('../db');

// Get all products
const getProducts = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM products WHERE stock > 0 ORDER BY created_at DESC');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: 'Gagal mengambil data produk'});
    }
};

//Get Produk By ID
const getProductByID = async (req, res ) => {
    const { id } = req.params;
    try{
        const result = await db.query(' SELECT * FROM products WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produk tidak ditemukan '});
        }
        res.status(200).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Gagal mengambil detail produk'});
    }
};

// POST tambah produk baru
// productController.js - versi aman
const createProduct = async (req, res) => {
  console.log("🚀 [1] Controller createProduct dipanggil");
  console.log("📦 Body diterima:", req.body);

  const { name, description, price, stock, image_url, category } = req.body;

  if (!name || price === undefined) {
    console.log("❌ [2] Validasi gagal: nama/harga kosong");
    return res.status(400).json({ error: 'Nama dan harga wajib diisi' });
  }

  const parsedPrice = parseFloat(price);
  const parsedStock = parseInt(stock, 10);

  if (isNaN(parsedPrice) || isNaN(parsedStock)) {
    console.log("❌ [3] Validasi gagal: harga/stok bukan angka");
    return res.status(400).json({ error: 'Harga dan stok harus berupa angka' });
  }

  try {
    console.log("⏳ [4] Mencoba query ke database...");

    const result = await db.query(
      `INSERT INTO products (name, description, price, stock, image_url, category)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, description, parsedPrice, parsedStock, image_url, category]
    );

    console.log("✅ [5] Query sukses:", result.rows[0]);
    return res.status(201).json(result.rows[0]);

  } catch (err) {
    console.error("🔥 [6] ERROR QUERY:", err.message);
    return res.status(500).json({ error: 'Gagal menambahkan produk' });
  }
};

// PUT update produk
const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, stock, image_url, category } = req.body;

    try {
        const result = await db.query(
            `UPDATE products SET name = $1, description = $2, price = $3, stock = $4, image_url = $5, category = $6
            WHERE id = $7
            RETURNING *`,
            [name, description, price, stock, image_url, category, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produk tidak ditemukan' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'gagal mengupdate produk' });
    }
};

//Delete Produk
const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await db.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produk tidak ditemukan' });
        }
        res.json({message: 'Produk berhasil dihapus', product: result.rows[0]});
    } catch (err) {
        res.status(500).json({ error: 'Gagal menghapus produk'});
    }
};

module.exports = {
    getProducts,
    getProductByID,
    createProduct,
    updateProduct,
    deleteProduct
};