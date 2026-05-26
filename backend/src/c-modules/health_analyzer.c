#include <stdio.h>
#include <stdlib.h>
#include <math.h>

typedef struct {
    float heartRate;
    char bloodPressure[20];
    float temperature;
    int spO2;
} VitalSigns;

typedef struct {
    int healthScore;
    char status[20];
    int riskCount;
} HealthAnalysis;

// Function to analyze vital signs
HealthAnalysis analyze_vitals(VitalSigns vitals) {
    HealthAnalysis analysis;
    analysis.healthScore = 100;
    analysis.riskCount = 0;

    // Heart Rate Analysis
    if (vitals.heartRate < 60.0 || vitals.heartRate > 100.0) {
        analysis.healthScore -= 10;
        analysis.riskCount++;
    }

    // Temperature Analysis
    if (vitals.temperature < 36.5 || vitals.temperature > 37.5) {
        analysis.healthScore -= 15;
        analysis.riskCount++;
    }

    // SpO2 Analysis
    if (vitals.spO2 < 95) {
        analysis.healthScore -= 20;
        analysis.riskCount++;
    }

    // Determine status
    if (analysis.healthScore >= 85) {
        strcpy(analysis.status, "normal");
    } else if (analysis.healthScore >= 70) {
        strcpy(analysis.status, "warning");
    } else {
        strcpy(analysis.status, "critical");
    }

    // Ensure health score stays in valid range
    if (analysis.healthScore < 0) {
        analysis.healthScore = 0;
    }

    return analysis;
}

// Main function
int main(int argc, char* argv[]) {
    VitalSigns vitals;
    
    // Parse command line arguments
    if (argc < 5) {
        printf("Usage: health_analyzer <heartRate> <bloodPressure> <temperature> <spO2>\n");
        return 1;
    }

    vitals.heartRate = atof(argv[1]);
    strcpy(vitals.bloodPressure, argv[2]);
    vitals.temperature = atof(argv[3]);
    vitals.spO2 = atoi(argv[4]);

    // Analyze vitals
    HealthAnalysis result = analyze_vitals(vitals);

    // Output results as JSON
    printf("{");
    printf("\"healthScore\": %d, ", result.healthScore);
    printf("\"status\": \"%s\", ", result.status);
    printf("\"riskCount\": %d", result.riskCount);
    printf("}\n");

    return 0;
}
