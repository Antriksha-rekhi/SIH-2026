require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/db');
const resumeRoutes = require('./routes/resumeRoutes');
const demoRoutes = require('./routes/demoRoutes');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', async (req,res) => {
  res.json({ status:'ok', database:'postgres', mock_llm:process.env.MOCK_LLM === 'true', timestamp:new Date().toISOString() });
});
app.use('/api/resumes', resumeRoutes);
app.use('/api/demo', demoRoutes);
app.use((req,res)=>res.status(404).json({message:'Route not found'}));
app.use((err,req,res,next)=>{
  console.error('[error]', err);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
(async()=>{
  try {
    await testConnection();
    app.listen(PORT,()=>console.log(`[server] AI Resume Builder API running on port ${PORT}`));
  } catch(err) {
    console.error('[db] PostgreSQL connection failed:', err.message);
    process.exit(1);
  }
})();
