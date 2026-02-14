import express from 'express';
import cors from 'cors';
import toolRoutes from './routes/tools.js';

const app = express();
const PORT = process.env.PORT || 4015;

app.use(cors());
app.use(express.json());

app.use('/api/tools', toolRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Tool Registry API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`🔧 Tool Registry API at http://localhost:${PORT}`);
});
