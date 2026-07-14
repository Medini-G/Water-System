/**
 * Custom Analysis Service
 * Provides predictive analysis and custom threshold monitoring
 */

class CustomAnalysisService {
    constructor() {
        this.customSettings = {
            flowRateThresholds: {
                normal: { min: 0, max: 50 },
                warning: { min: 50, max: 100 },
                critical: { min: 100, max: 999 }
            },
            alertSensitivity: 'medium', // low, medium, high
            zoneSettings: {},
            predictionWindow: 48 // hours
        };
        
        this.historicalData = [];
        this.predictions = [];
        
        console.log('🔮 Custom Analysis Service initialized');
        
        // Start prediction engine
        this.startPredictionEngine();
    }

    // Start the prediction engine
    startPredictionEngine() {
        // Generate predictions every 30 seconds
        setInterval(() => {
            this.generatePredictions();
        }, 30000);
        
        console.log('✓ Prediction engine started');
    }

    // Generate predictive analysis
    generatePredictions() {
        const now = new Date();
        
        // Simulate predictive analysis
        const predictions = [];
        
        // Predict potential issues in next 48 hours
        for (let i = 1; i <= 48; i += 6) {
            const probability = Math.random();
            
            if (probability > 0.7) { // 30% chance of prediction
                const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'Pipeline Sector 5'];
                const riskLevels = ['low', 'medium', 'high'];
                
                const prediction = {
                    id: Date.now() + i,
                    predictedTime: new Date(now.getTime() + i * 60 * 60 * 1000).toISOString(),
                    hoursAhead: i,
                    location: zones[Math.floor(Math.random() * zones.length)],
                    riskLevel: riskLevels[Math.floor(Math.random() * riskLevels.length)],
                    predictedFlowRate: (Math.random() * 150 + 50).toFixed(1),
                    confidence: (Math.random() * 30 + 70).toFixed(1), // 70-100%
                    type: Math.random() > 0.5 ? 'leak' : 'high_usage',
                    recommendation: this.getRecommendation(riskLevels[Math.floor(Math.random() * riskLevels.length)])
                };
                
                predictions.push(prediction);
            }
        }
        
        this.predictions = predictions;
        
        if (predictions.length > 0) {
            console.log(`\n🔮 PREDICTIVE ANALYSIS`);
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log(`Generated ${predictions.length} predictions for next 48 hours`);
            predictions.forEach(p => {
                console.log(`  • ${p.location} - ${p.riskLevel.toUpperCase()} risk in ${p.hoursAhead}h (${p.confidence}% confidence)`);
            });
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        }
    }

    // Get recommendation based on risk level
    getRecommendation(riskLevel) {
        const recommendations = {
            low: 'Monitor closely. No immediate action required.',
            medium: 'Schedule inspection within 24 hours. Increase monitoring frequency.',
            high: 'Immediate inspection recommended. Prepare emergency response team.'
        };
        return recommendations[riskLevel] || recommendations.medium;
    }

    // Get current predictions
    getPredictions() {
        return {
            predictions: this.predictions,
            totalPredictions: this.predictions.length,
            highRiskCount: this.predictions.filter(p => p.riskLevel === 'high').length,
            mediumRiskCount: this.predictions.filter(p => p.riskLevel === 'medium').length,
            lowRiskCount: this.predictions.filter(p => p.riskLevel === 'low').length,
            generatedAt: new Date().toISOString()
        };
    }

    // Update custom settings
    updateSettings(newSettings) {
        console.log('⚙️ Updating custom analysis settings:', newSettings);
        
        if (newSettings.flowRateThresholds) {
            this.customSettings.flowRateThresholds = {
                ...this.customSettings.flowRateThresholds,
                ...newSettings.flowRateThresholds
            };
        }
        
        if (newSettings.alertSensitivity) {
            this.customSettings.alertSensitivity = newSettings.alertSensitivity;
        }
        
        if (newSettings.zoneSettings) {
            this.customSettings.zoneSettings = {
                ...this.customSettings.zoneSettings,
                ...newSettings.zoneSettings
            };
        }
        
        if (newSettings.predictionWindow) {
            this.customSettings.predictionWindow = newSettings.predictionWindow;
        }
        
        console.log('✓ Settings updated successfully');
        
        // Regenerate predictions with new settings
        this.generatePredictions();
        
        return this.customSettings;
    }

    // Get current settings
    getSettings() {
        return this.customSettings;
    }

    // Analyze specific zone
    analyzeZone(zoneName) {
        console.log(`🔍 Analyzing zone: ${zoneName}`);
        
        const zonePredictions = this.predictions.filter(p => p.location.includes(zoneName));
        
        return {
            zone: zoneName,
            predictions: zonePredictions,
            riskScore: this.calculateRiskScore(zonePredictions),
            recommendation: this.getZoneRecommendation(zonePredictions),
            analyzedAt: new Date().toISOString()
        };
    }

    // Calculate risk score for a zone
    calculateRiskScore(predictions) {
        if (predictions.length === 0) return 0;
        
        const weights = { high: 3, medium: 2, low: 1 };
        const totalWeight = predictions.reduce((sum, p) => sum + weights[p.riskLevel], 0);
        const maxWeight = predictions.length * 3;
        
        return Math.round((totalWeight / maxWeight) * 100);
    }

    // Get zone recommendation
    getZoneRecommendation(predictions) {
        const highRisk = predictions.filter(p => p.riskLevel === 'high').length;
        
        if (highRisk > 0) {
            return 'URGENT: Multiple high-risk predictions detected. Immediate inspection required.';
        } else if (predictions.length > 2) {
            return 'CAUTION: Multiple predictions detected. Schedule preventive maintenance.';
        } else if (predictions.length > 0) {
            return 'MONITOR: Some predictions detected. Continue monitoring.';
        } else {
            return 'NORMAL: No predictions detected. Zone operating normally.';
        }
    }

    // Run custom analysis with user parameters
    runCustomAnalysis(parameters) {
        console.log('🎯 Running custom analysis with parameters:', parameters);
        
        const {
            zones = ['All'],
            timeWindow = 24,
            minConfidence = 70,
            riskLevels = ['low', 'medium', 'high']
        } = parameters;
        
        let filteredPredictions = this.predictions;
        
        // Filter by zones
        if (!zones.includes('All')) {
            filteredPredictions = filteredPredictions.filter(p => 
                zones.some(zone => p.location.includes(zone))
            );
        }
        
        // Filter by time window
        filteredPredictions = filteredPredictions.filter(p => 
            p.hoursAhead <= timeWindow
        );
        
        // Filter by confidence
        filteredPredictions = filteredPredictions.filter(p => 
            parseFloat(p.confidence) >= minConfidence
        );
        
        // Filter by risk levels
        filteredPredictions = filteredPredictions.filter(p => 
            riskLevels.includes(p.riskLevel)
        );
        
        return {
            results: filteredPredictions,
            summary: {
                totalResults: filteredPredictions.length,
                highRisk: filteredPredictions.filter(p => p.riskLevel === 'high').length,
                mediumRisk: filteredPredictions.filter(p => p.riskLevel === 'medium').length,
                lowRisk: filteredPredictions.filter(p => p.riskLevel === 'low').length,
                avgConfidence: filteredPredictions.length > 0 
                    ? (filteredPredictions.reduce((sum, p) => sum + parseFloat(p.confidence), 0) / filteredPredictions.length).toFixed(1)
                    : 0
            },
            parameters: parameters,
            analyzedAt: new Date().toISOString()
        };
    }
}

// Create singleton instance
const customAnalysisService = new CustomAnalysisService();

module.exports = customAnalysisService;
