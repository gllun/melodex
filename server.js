const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// ⚠️ REMPLACE PAR TON TOKEN
const DISCOGS_TOKEN = 'QYKLBFXkppodSiEqLRZQAhaQDQHDMCELiKvCvJyh';

// Activer CORS pour toutes les origines
app.use(cors());

// Servir les fichiers statiques (HTML, CSS, JS)
app.use(express.static(__dirname));

// Route API de recherche
app.get('/api/search', async (req, res) => {
    const { q, page = 1 } = req.query;
    
    if (!q) {
        return res.status(400).json({ error: 'Query manquante' });
    }
    
    try {
        const url = `https://api.discogs.com/database/search?q=${encodeURIComponent(q)}&type=release&per_page=20&page=${page}`;
        
        const response = await fetch(url, {
            headers: {
                'Authorization': `Discogs token=${DISCOGS_TOKEN}`,
                'User-Agent': 'Melodex/1.0'
            }
        });
        
        if (!response.ok) {
            throw new Error(`Discogs API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});

// Route API pour les détails d'un release
app.get('/api/release/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        const url = `https://api.discogs.com/releases/${id}`;
        
        const response = await fetch(url, {
            headers: {
                'Authorization': `Discogs token=${DISCOGS_TOKEN}`,
                'User-Agent': 'Melodex/1.0'
            }
        });
        
        if (!response.ok) {
            throw new Error(`Discogs API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📂 Ouvre http://localhost:${PORT}/index.html dans ton navigateur`);
});