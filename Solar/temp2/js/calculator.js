// Solar Calculator Logic

class SolarCalculator {
    constructor() {
        // Constants for calculations (Indian context)
        this.costPerUnit = 7; // Average ₹7 per kWh in India
        this.unitsPerKwPerMonth = 120; // Average generation per kW installed
        this.installationCostPerKw = 45000; // ₹45,000 per kW
        this.maintenanceCostPerYear = 0.01; // 1% of installation cost
        this.governmentSubsidy = 0.3; // 30% subsidy for residential (up to 3kW)
        this.degradationRate = 0.005; // 0.5% per year
        this.billReductionPercent = 0.8; // 80% bill reduction
    }

    // Calculate recommended system size based on monthly bill
    calculateSystemSize(monthlyBill) {
        const unitsConsumed = monthlyBill / this.costPerUnit;
        const systemSizeKw = Math.ceil((unitsConsumed / this.unitsPerKwPerMonth) * 2) / 2; // Round to nearest 0.5 kW
        return Math.max(1, systemSizeKw); // Minimum 1 kW
    }

    // Calculate installation cost
    calculateInstallationCost(systemSizeKw) {
        const baseCost = systemSizeKw * this.installationCostPerKw;

        // Apply subsidy for systems up to 3kW
        let subsidyAmount = 0;
        if (systemSizeKw <= 3) {
            subsidyAmount = baseCost * this.governmentSubsidy;
        } else {
            // Subsidy only on first 3kW
            subsidyAmount = (3 * this.installationCostPerKw) * this.governmentSubsidy;
        }

        return {
            totalCost: baseCost,
            subsidyAmount: subsidyAmount,
            finalCost: baseCost - subsidyAmount
        };
    }

    // Calculate monthly savings
    calculateMonthlySavings(monthlyBill) {
        return Math.round(monthlyBill * this.billReductionPercent);
    }

    // Calculate payback period
    calculatePaybackPeriod(installationCost, monthlySavings) {
        const yearlySavings = monthlySavings * 12;
        const yearlyMaintenance = installationCost * this.maintenanceCostPerYear;
        const netYearlySavings = yearlySavings - yearlyMaintenance;

        return (installationCost / netYearlySavings).toFixed(1);
    }

    // Calculate 25-year savings
    calculate25YearSavings(monthlySavings, installationCost) {
        let totalSavings = 0;
        let currentMonthlySavings = monthlySavings;

        for (let year = 1; year <= 25; year++) {
            // Account for panel degradation
            if (year > 1) {
                currentMonthlySavings *= (1 - this.degradationRate);
            }

            totalSavings += currentMonthlySavings * 12;
        }

        // Subtract installation cost and maintenance
        const totalMaintenance = installationCost * this.maintenanceCostPerYear * 25;
        const netSavings = totalSavings - installationCost - totalMaintenance;

        return Math.round(netSavings);
    }

    // Calculate environmental impact
    calculateEnvironmentalImpact(systemSizeKw) {
        const yearlyGeneration = systemSizeKw * this.unitsPerKwPerMonth * 12; // kWh per year
        const co2Reduction = yearlyGeneration * 0.82; // 0.82 kg CO2 per kWh in India
        const treesEquivalent = co2Reduction / 20; // One tree absorbs ~20kg CO2 per year

        return {
            yearlyGeneration: Math.round(yearlyGeneration),
            co2Reduction: Math.round(co2Reduction),
            treesEquivalent: Math.round(treesEquivalent)
        };
    }

    // Main calculation function
    calculate(monthlyBill) {
        const systemSize = this.calculateSystemSize(monthlyBill);
        const costs = this.calculateInstallationCost(systemSize);
        const monthlySavings = this.calculateMonthlySavings(monthlyBill);
        const paybackPeriod = this.calculatePaybackPeriod(costs.finalCost, monthlySavings);
        const savings25Years = this.calculate25YearSavings(monthlySavings, costs.finalCost);
        const environmental = this.calculateEnvironmentalImpact(systemSize);

        return {
            systemSize: systemSize,
            installationCost: costs.totalCost,
            subsidyAmount: costs.subsidyAmount,
            finalCost: costs.finalCost,
            monthlySavings: monthlySavings,
            yearlySavings: monthlySavings * 12,
            paybackPeriod: paybackPeriod,
            savings25Years: savings25Years,
            yearlyGeneration: environmental.yearlyGeneration,
            co2Reduction: environmental.co2Reduction,
            treesEquivalent: environmental.treesEquivalent
        };
    }

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }

    // Format number
    formatNumber(number) {
        return new Intl.NumberFormat('en-IN').format(number);
    }
}

// Create global calculator instance
const solarCalculator = new SolarCalculator();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SolarCalculator;
}
