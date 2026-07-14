const express = require('express');
const router = express.Router();
const customAnalysisService = require('../services/customAnalysisService');

console.log('🔮 Loading custom analysis routes...');

// Get predictions
router.get('/predictions', (req, res) => {
    try {
        console.log('📊 Predictions endpoint hit');
        const predictions = customAnalysisService.getPredictions();
        res.json(predictions);
    } catch (error) {
        console.error('Error getting predictions:', error);
        res.status(500).json({ error: 'Failed to get predictions', details: error.message });
    }
});

// Get current settings
router.get('/settings', (req, res) => {
    try {
        console.log('⚙️ Settings endpoint hit');
        const settings = customAnalysisService.getSettings();
        res.json(settings);
    } catch (error) {
        console.error('Error getting settings:', error);
        res.status(500).json({ error: 'Failed to get settings', details: error.message });
    }
});

// Update settings
router.post('/settings', (req, res) => {
    try {
        console.log('⚙️ Update settings endpoint hit');
        const newSettings = req.body;
        const updatedSettings = customAnalysisService.updateSettings(newSettings);
        res.json({
            success: true,
            message: 'Settings updated successfully',
            settings: updatedSettings
        });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({ error: 'Failed to update settings', details: error.message });
    }
});

// Analyze specific zone
router.get('/analyze-zone/:zoneName', (req, res) => {
    try {
        const { zoneName } = req.params;
        console.log(`🔍 Analyze zone endpoint hit: ${zoneName}`);
        const analysis = customAnalysisService.analyzeZone(zoneName);
        res.json(analysis);
    } catch (error) {
        console.error('Error analyzing zone:', error);
        res.status(500).json({ error: 'Failed to analyze zone', details: error.message });
    }
});

// Run custom analysis
router.post('/run-analysis', (req, res) => {
    try {
        console.log('🎯 Run custom analysis endpoint hit');
        const parameters = req.body;
        const results = customAnalysisService.runCustomAnalysis(parameters);
        res.json(results);
    } catch (error) {
        console.error('Error running custom analysis:', error);
        res.status(500).json({ error: 'Failed to run analysis', details: error.message });
    }
});

console.log('✓ Custom analysis routes loaded successfully');

module.exports = router;
