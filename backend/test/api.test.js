const request = require('supertest');
const app = require('../src/server');
const { db } = require('../src/config/database');

// Données de test
const testAchat1 = { nom: 'Pomme', prix: 1.5 };
const testAchat2 = { nom: 'Poire', prix: 2.0 };
const testAchat3 = { nom: 'Pomme', prix: 1.8 };

describe('API de gestion des courses familiales', () => {
  // Avant chaque test, on nettoie la base de données
  beforeEach(async () => {
    await new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('DELETE FROM achats', () => {
          db.run('DELETE FROM produits', resolve);
        });
      });
    });
  });

  describe('POST /api/achats', () => {
    it('devrait ajouter un nouvel achat', async () => {
      const res = await request(app)
        .post('/api/achats')
        .send(testAchat1);
      
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.produit).toBe(testAchat1.nom);
      expect(res.body.prix).toBe(testAchat1.prix);
    });

    it('devrait retourner une erreur si le prix est invalide', async () => {
      const res = await request(app)
        .post('/api/achats')
        .send({ nom: 'Banane', prix: 'invalide' });
      
      expect(res.statusCode).toEqual(400);
    });
  });

  describe('GET /api/achats', () => {
    it('devrait retourner la liste des achats', async () => {
      // Ajouter des achats de test
      await request(app).post('/api/achats').send(testAchat1);
      await request(app).post('/api/achats').send(testAchat2);

      const res = await request(app).get('/api/achats');
      
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(2);
    });
  });

  describe('GET /api/statistiques/top-produit', () => {
    it('devrait retourner le produit le plus acheté', async () => {
      // Ajouter des achats de test
      await request(app).post('/api/achats').send(testAchat1); // Pomme
      await request(app).post('/api/achats').send(testAchat2); // Poire
      await request(app).post('/api/achats').send(testAchat3); // Pomme

      const res = await request(app).get('/api/statistiques/top-produit');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.produit).toBe('Pomme');
      expect(res.body.nombreAchats).toBe(2);
    });

    it('devrait gérer le cas où il y a une égalité', async () => {
      // Ajouter des achats de test avec égalité
      await request(app).post('/api/achats').send(testAchat1); // Pomme
      await request(app).post('/api/achats').send(testAchat2); // Poire

      const res = await request(app).get('/api/statistiques/top-produit');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.message).toContain('égalité');
    });
  });

  describe('GET /api/statistiques/total-depenses', () => {
    it('devrait calculer correctement le total des dépenses', async () => {
      // Ajouter des achats de test
      await request(app).post('/api/achats').send(testAchat1); // 1.5
      await request(app).post('/api/achats').send(testAchat2); // 2.0
      await request(app).post('/api/achats').send(testAchat3); // 1.8

      const res = await request(app).get('/api/statistiques/total-depenses');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.total).toBeCloseTo(5.3); // 1.5 + 2.0 + 1.8 = 5.3
    });
  });
});
