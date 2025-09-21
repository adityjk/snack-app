const express = require('express');
const multer = require('multer');
const cloudinary = require('../utils/cloudinaryConfig');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/image', upload.single('image'), async (requestAnimationFrame, res) => {
    try{
        if (!req.file) {
            console.error('CLoudinary error')
        }

        const stream = cloudinary.uploader.upload_stream(
            { folder: 'snack_products' },
            (error, result) => {
                if (error) {
                    console.error('Cloudinary error:',);
                    return res.status(500).json({ error: 'Upload ke Cloudinary gagal' });
                }

                res.status(200).json({
                    url: result.secure_url,
                    public_id: result.public_id
                });
            }
        );
        stream.end(req.file.buffer);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Terjadi kesalahan server' });
    }
});

module.exports = router;