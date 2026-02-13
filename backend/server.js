const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadsDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `memory-${unique}${ext}`);
  }
});

const fileFilter = (_, file, cb) => {
  const allowedTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only png, jpg, jpeg, webp files are allowed.'));
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Image file is required.' });
  }

  return res.status(201).json({
    message: 'Upload successful',
    image: {
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`
    }
  });
});

app.get('/api/images', (_, res) => {
  try {
    const files = fs
      .readdirSync(uploadsDir)
      .filter((file) => file !== '.gitkeep')
      .sort((a, b) => {
        const aTime = fs.statSync(path.join(uploadsDir, a)).mtimeMs;
        const bTime = fs.statSync(path.join(uploadsDir, b)).mtimeMs;
        return bTime - aTime;
      })
      .map((filename) => ({
        filename,
        url: `/uploads/${filename}`
      }));

    return res.json({ images: files });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load images.' });
  }
});

app.use((error, _, res, __) => {
  if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'Image must be smaller than 10MB.' });
  }

  return res.status(400).json({ message: error.message || 'Upload failed.' });
});

app.listen(PORT, () => {
  console.log(`Valentine backend running on http://localhost:${PORT}`);
});
