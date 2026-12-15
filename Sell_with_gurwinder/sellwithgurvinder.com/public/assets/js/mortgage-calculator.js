/**
 * Mortgage Calculator Engine for Sell With Gurvinder
 * Matches exact mortgagecalculator.org layout & calculations
 */

(function () {
  'use strict';

  // Input Elements
  const homePriceInput = document.getElementById('homePrice');
  const downPaymentDollars = document.getElementById('downPaymentDollars');
  const downPaymentPercent = document.getElementById('downPaymentPercent');
  const downRadioDollar = document.getElementById('downRadioDollar');
  const downRadioPct = document.getElementById('downRadioPct');
  const loanAmountInput = document.getElementById('loanAmount');
  const interestRateInput = document.getElementById('interestRate');
  const loanTermSelect = document.getElementById('loanTerm');
  const startMonthSelect = document.getElementById('startMonth');
  const startYearInput = document.getElementById('startYear');
  const propertyTaxInput = document.getElementById('propertyTax');
  const pmiRateInput = document.getElementById('pmiRate');
  const homeInsuranceInput = document.getElementById('homeInsurance');
  const hoaFeeInput = document.getElementById('hoaFee');
  const loanTypeSelect = document.getElementById('loanType');
  const buyRefiSelect = document.getElementById('buyRefi');
  const calculateBtn = document.getElementById('calculateBtn');

  // Repayment Summary Elements
  const sumTotalMonthly = document.getElementById('sumTotalMonthly');
  const sumPmiStatus = document.getElementById('sumPmiStatus');
  const sumDownDollars = document.getElementById('sumDownDollars');
  const sumDownPct = document.getElementById('sumDownPct');
  const sumPayoffDate = document.getElementById('sumPayoffDate');
  const sumTotalInterest = document.getElementById('sumTotalInterest');
  const sumMonthlyTax = document.getElementById('sumMonthlyTax');
  const sumTotalTax = document.getElementById('sumTotalTax');
  const sumMonthlyIns = document.getElementById('sumMonthlyIns');
  const sumTotalIns = document.getElementById('sumTotalIns');
  const sumAnnualPayment = document.getElementById('sumAnnualPayment');
  const sumTotalPayments = document.getElementById('sumTotalPayments');

  // Chart & Visual Elements
  const topChartContainer = document.getElementById('topChartContainer');
  const chartTooltip = document.getElementById('chartTooltip');

  // Amortization Table Elements
  const scheduleTableBody = document.getElementById('scheduleTableBody');
  const viewToggleAnnual = document.getElementById('viewToggleAnnual');
  const viewToggleMonthly = document.getElementById('viewToggleMonthly');
  const exportCsvBtn = document.getElementById('exportCsvBtn');

  // State
  let currentSchedule = [];
  let isAnnualView = true;

  // Formatter
  const fmt = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val || 0);

  function calculateMortgage() {
    if (!homePriceInput || !sumTotalMonthly) return;

    const homePrice = Math.max(0, parseFloat(homePriceInput.value) || 0);
    let downDollars = parseFloat(downPaymentDollars.value) || 0;
    let downPct = parseFloat(downPaymentPercent.value) || 0;

    // Sync Loan Amount
    const loanAmount = Math.max(0, homePrice - downDollars);
    if (loanAmountInput) loanAmountInput.value = Math.round(loanAmount);

    const annualRate = parseFloat(interestRateInput.value) || 0;
    const loanTermYears = parseInt(loanTermSelect.value) || 30;
    const numPayments = loanTermYears * 12;
    const monthlyRate = (annualRate / 100) / 12;

    const startM = parseInt(startMonthSelect.value) || 7;
    const startY = parseInt(startYearInput.value) || new Date().getFullYear();

    // Property Tax (annual dollars or percent)
    let annualTax = parseFloat(propertyTaxInput.value) || 0;
    const monthlyTax = annualTax / 12;

    // Home Insurance
    const annualIns = parseFloat(homeInsuranceInput.value) || 0;
    const monthlyIns = annualIns / 12;

    // Loan Type Rules & PMI
    const loanType = loanTypeSelect ? loanTypeSelect.value : 'conventional';
    let pmiRatePct = parseFloat(pmiRateInput.value) || 0;
    let monthlyPMI = 0;
    let pmiText = 'not required';

    if (loanType === 'va') {
      pmiText = 'VA (No PMI)';
    } else if (loanType === 'usda') {
      pmiText = 'USDA Guarantee';
      monthlyPMI = (loanAmount * 0.0035) / 12;
    } else if (loanType === 'fha') {
      monthlyPMI = (loanAmount * 0.0085) / 12;
      pmiText = `${fmt(monthlyPMI)} / mo`;
    } else {
      // Conventional
      if (downPct < 20) {
        monthlyPMI = (loanAmount * (pmiRatePct / 100)) / 12;
        pmiText = `${fmt(monthlyPMI)} / mo`;
      }
    }

    // Monthly HOA
    const monthlyHoa = parseFloat(hoaFeeInput.value) || 0;

    // Monthly Principal & Interest (P&I)
    let monthlyPI = 0;
    if (monthlyRate > 0 && loanAmount > 0) {
      monthlyPI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    } else if (loanAmount > 0) {
      monthlyPI = loanAmount / numPayments;
    }

    // Total Monthly Payment
    const totalMonthly = monthlyPI + monthlyTax + monthlyIns + monthlyPMI + monthlyHoa;

    // Amortization Schedule Calculation
    let balance = loanAmount;
    let totalInterestPaid = 0;
    let schedule = [];

    let curMonth = startM;
    let curYear = startY;

    for (let i = 1; i <= numPayments; i++) {
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = Math.min(balance, monthlyPI - interestForMonth);
      totalInterestPaid += interestForMonth;
      balance = Math.max(0, balance - principalForMonth);

      const monthName = new Date(curYear, curMonth - 1).toLocaleString('default', { month: 'short' });

      schedule.push({
        num: i,
        month: monthName,
        year: curYear,
        dateStr: `${monthName}, ${curYear}`,
        principal: principalForMonth,
        interest: interestForMonth,
        taxesAndFees: monthlyTax + monthlyIns + monthlyPMI + monthlyHoa,
        totalInterest: totalInterestPaid,
        balance: balance
      });

      curMonth++;
      if (curMonth > 12) {
        curMonth = 1;
        curYear++;
      }
    }

    currentSchedule = schedule;

    const totalTaxPaid = monthlyTax * numPayments;
    const totalInsPaid = monthlyIns * numPayments;
    const totalPmiPaid = monthlyPMI * numPayments;
    const totalHoaPaid = monthlyHoa * numPayments;
    const totalAllPayments = (monthlyPI * numPayments) + totalTaxPaid + totalInsPaid + totalPmiPaid + totalHoaPaid;
    const annualPaymentAmount = totalMonthly * 12;

    const payoffMonthName = new Date(curYear, curMonth - 2).toLocaleString('default', { month: 'short' });
    const payoffDateStr = `${payoffMonthName}, ${curYear}`;

    // Update Repayment Summary Grid
    sumTotalMonthly.textContent = fmt(totalMonthly);
    sumPmiStatus.textContent = pmiText;
    sumDownDollars.textContent = fmt(downDollars);
    sumDownPct.textContent = `${downPct.toFixed(2)}%`;
    sumPayoffDate.textContent = payoffDateStr;
    sumTotalInterest.textContent = fmt(totalInterestPaid);
    sumMonthlyTax.textContent = fmt(monthlyTax);
    sumTotalTax.textContent = fmt(totalTaxPaid);
    sumMonthlyIns.textContent = fmt(monthlyIns);
    sumTotalIns.textContent = fmt(totalInsPaid);
    sumAnnualPayment.textContent = fmt(annualPaymentAmount);
    sumTotalPayments.textContent = fmt(totalAllPayments);

    // Render Top Amortization Stacked Bar Chart
    renderTopAmortizationChart(loanAmount, schedule, loanTermYears, startY);

    // Render Amortization Table
    renderAmortizationTable();
  }

  // Render Top Interactive Amortization Chart ("Your Mortgage Payment Information")
  function renderTopAmortizationChart(initialLoanAmount, schedule, loanTermYears, startYear) {
    if (!topChartContainer) return;

    // Aggregate by Year
    const yearlyMap = {};
    schedule.forEach(r => {
      if (!yearlyMap[r.year]) {
        yearlyMap[r.year] = { year: r.year, principal: 0, interest: 0, taxesAndFees: 0, endBalance: r.balance };
      }
      yearlyMap[r.year].principal += r.principal;
      yearlyMap[r.year].interest += r.interest;
      yearlyMap[r.year].taxesAndFees += r.taxesAndFees;
      yearlyMap[r.year].endBalance = r.balance;
    });

    const yearlyArray = Object.values(yearlyMap);
    if (!yearlyArray.length) return;

    // Determine max values for scaling
    let maxYearlyPayment = 0;
    yearlyArray.forEach(y => {
      const totalYrPay = y.principal + y.interest + y.taxesAndFees;
      if (totalYrPay > maxYearlyPayment) maxYearlyPayment = totalYrPay;
    });

    const maxBalance = Math.max(initialLoanAmount, yearlyArray[0].endBalance);

    let barsHtml = '';
    const totalYears = yearlyArray.length;

    // Generate Balance Line points for SVG path
    let linePoints = [];

    yearlyArray.forEach((y, idx) => {
      const xPct = ((idx + 0.5) / totalYears) * 100;
      const balanceYPct = 100 - ((y.endBalance / maxBalance) * 85);
      linePoints.push(`${xPct},${balanceYPct}`);

      const tfHeightPct = (y.taxesAndFees / maxYearlyPayment) * 80;
      const intHeightPct = (y.interest / maxYearlyPayment) * 80;
      const prinHeightPct = (y.principal / maxYearlyPayment) * 80;

      const isKeyYear = idx === 0 || idx === Math.floor(totalYears / 5) || idx === Math.floor(totalYears * 2 / 5) || idx === Math.floor(totalYears * 3 / 5) || idx === Math.floor(totalYears * 4 / 5) || idx === totalYears - 1;

      barsHtml += `
        <div class="chart-bar-col" data-year="${y.year}" data-tf="${y.taxesAndFees}" data-int="${y.interest}" data-prin="${y.principal}" data-bal="${y.endBalance}" style="left: ${(idx / totalYears) * 100}%; width: ${100 / totalYears}%;">
          <div class="chart-stacked-bar">
            <div class="bar-segment bar-taxes" style="height: ${tfHeightPct}%;"></div>
            <div class="bar-segment bar-interest" style="height: ${intHeightPct}%;"></div>
            <div class="bar-segment bar-principal" style="height: ${prinHeightPct}%;"></div>
          </div>
          ${isKeyYear ? `<span class="chart-year-label">${y.year}</span>` : ''}
        </div>
      `;
    });

    topChartContainer.innerHTML = `
      <div class="chart-header-bar">
        <span>Your Mortgage Payment Information</span>
        <div class="chart-legend-row">
          <span><i class="legend-dot dot-taxes"></i> Taxes & Fees</span>
          <span><i class="legend-dot dot-interest"></i> Interest</span>
          <span><i class="legend-dot dot-principal"></i> Principal</span>
          <span><i class="legend-dot dot-balance"></i> Balance</span>
        </div>
      </div>
      <div class="chart-scroll-wrap">
        <div class="chart-body-wrap">
          <!-- Balance Y-Axis Labels -->
          <div class="y-axis left-axis">
            <span>${Math.round(maxBalance / 1000)}k</span>
            <span>${Math.round((maxBalance * 0.66) / 1000)}k</span>
            <span>${Math.round((maxBalance * 0.33) / 1000)}k</span>
            <span>0</span>
          </div>

          <!-- Chart Bars & Line -->
          <div class="chart-bars-stage">
            ${barsHtml}
            <!-- Balance Trendline -->
            <svg class="balance-line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline points="${linePoints.join(' ')}" fill="none" stroke="#1C2B22" stroke-width="2.5" stroke-linecap="round" />
              ${yearlyArray.map((y, idx) => {
                const xPct = ((idx + 0.5) / totalYears) * 100;
                const balanceYPct = 100 - ((y.endBalance / maxBalance) * 85);
                return `<circle cx="${xPct}" cy="${balanceYPct}" r="1.5" fill="#1C2B22" />`;
              }).join('')}
            </svg>
          </div>

          <!-- Payments Y-Axis Labels -->
          <div class="y-axis right-axis">
            <span>${Math.round(maxYearlyPayment / 1000)}k</span>
            <span>${Math.round((maxYearlyPayment * 0.66) / 1000)}k</span>
            <span>${Math.round((maxYearlyPayment * 0.33) / 1000)}k</span>
            <span>0</span>
          </div>
        </div>
      </div>
      <div class="chart-selected-info-bar" id="chartSelectedInfoBar">
        <span><i class="fa-solid fa-hand-pointer" style="color:#C9A84C; margin-right:6px;"></i> Tap or hover any year bar to view payment breakdown</span>
      </div>
      <div class="chart-mobile-scroll-hint">
        <i class="fa-solid fa-arrows-left-right" style="margin-right:6px;"></i> Swipe chart horizontally to explore all ${totalYears} years
      </div>
    `;

    // Interactive Bar Selection & Tooltips
    function updateSelectedBar(col) {
      document.querySelectorAll('.chart-bar-col').forEach(c => c.classList.remove('bar-selected'));
      col.classList.add('bar-selected');

      const yr = col.getAttribute('data-year');
      const tf = parseFloat(col.getAttribute('data-tf'));
      const int = parseFloat(col.getAttribute('data-int'));
      const prin = parseFloat(col.getAttribute('data-prin'));
      const bal = parseFloat(col.getAttribute('data-bal'));

      const infoBar = document.getElementById('chartSelectedInfoBar');
      if (infoBar) {
        infoBar.innerHTML = `
          <strong style="color:#C9A84C;">Year ${yr} Summary:</strong>
          <span>Balance: <strong>${fmt(bal)}</strong></span>
          <span>Principal: <strong style="color:#70B8E8;">${fmt(prin)}</strong></span>
          <span>Interest: <strong style="color:#2176AE;">${fmt(int)}</strong></span>
          <span>Taxes & Fees: <strong style="color:#A0D2EB;">${fmt(tf)}</strong></span>
        `;
      }

      if (chartTooltip) {
        chartTooltip.innerHTML = `
          <strong style="color:var(--clay); font-size:0.9rem;">Year ${yr}</strong><br>
          <span style="color:#70B8E8;">Taxes & Fees:</span> ${fmt(tf)}<br>
          <span style="color:#2176AE;">Interest:</span> ${fmt(int)}<br>
          <span style="color:#0C4767;">Principal:</span> ${fmt(prin)}<br>
          <span style="color:#F6F2E9; font-weight:700;">Balance:</span> ${fmt(bal)}
        `;
      }
    }

    document.querySelectorAll('.chart-bar-col').forEach(col => {
      col.addEventListener('mouseenter', () => {
        updateSelectedBar(col);
        if (chartTooltip) chartTooltip.style.display = 'block';
      });

      col.addEventListener('mousemove', (e) => {
        if (!chartTooltip) return;
        const tipWidth = chartTooltip.offsetWidth || 190;
        let left = e.pageX + 15;
        if (left + tipWidth > window.innerWidth - 12) {
          left = Math.max(12, e.pageX - tipWidth - 15);
        }
        chartTooltip.style.left = `${left}px`;
        chartTooltip.style.top = `${e.pageY - 60}px`;
      });

      col.addEventListener('mouseleave', () => {
        if (chartTooltip) chartTooltip.style.display = 'none';
      });

      // Mobile Touch / Click Support
      col.addEventListener('click', (e) => {
        e.stopPropagation();
        updateSelectedBar(col);
      });
    });
  }

  // Render Amortization Table
  function renderAmortizationTable() {
    if (!scheduleTableBody || !currentSchedule.length) return;

    let rowsHtml = '';

    if (isAnnualView) {
      const annualData = {};
      currentSchedule.forEach((row) => {
        if (!annualData[row.year]) {
          annualData[row.year] = { year: row.year, principal: 0, interest: 0, endBalance: 0 };
        }
        annualData[row.year].principal += row.principal;
        annualData[row.year].interest += row.interest;
        annualData[row.year].endBalance = row.balance;
      });

      let cumInterest = 0;
      Object.values(annualData).forEach((yr) => {
        cumInterest += yr.interest;
        rowsHtml += `
          <tr>
            <td style="font-weight: 600;">Year ${yr.year}</td>
            <td style="color: #25D366; font-weight: 600;">${fmt(yr.principal)}</td>
            <td style="color: #E07A5F;">${fmt(yr.interest)}</td>
            <td style="color: #666;">${fmt(cumInterest)}</td>
            <td style="font-weight: 600; color: #1C2B22;">${fmt(yr.endBalance)}</td>
          </tr>
        `;
      });
    } else {
      currentSchedule.forEach((row) => {
        rowsHtml += `
          <tr>
            <td>#${row.num} (${row.dateStr})</td>
            <td style="color: #25D366;">${fmt(row.principal)}</td>
            <td style="color: #E07A5F;">${fmt(row.interest)}</td>
            <td style="color: #666;">${fmt(row.totalInterest)}</td>
            <td style="font-weight: 600;">${fmt(row.balance)}</td>
          </tr>
        `;
      });
    }

    scheduleTableBody.innerHTML = rowsHtml;
  }

  // Sync Input Handlers & Triggers
  function initEventHandlers() {
    // Bi-directional Down Payment Sync
    function syncDownFromDollars() {
      const price = parseFloat(homePriceInput.value) || 0;
      const dollars = parseFloat(downPaymentDollars.value) || 0;
      downPaymentPercent.value = price > 0 ? ((dollars / price) * 100).toFixed(2) : 0;
    }

    function syncDownFromPct() {
      const price = parseFloat(homePriceInput.value) || 0;
      const pct = parseFloat(downPaymentPercent.value) || 0;
      downPaymentDollars.value = Math.round((price * pct) / 100);
    }

    if (homePriceInput) {
      homePriceInput.addEventListener('input', () => {
        syncDownFromPct();
        calculateMortgage();
      });
    }
    if (downPaymentDollars) {
      downPaymentDollars.addEventListener('input', () => {
        syncDownFromDollars();
        calculateMortgage();
      });
    }
    if (downPaymentPercent) {
      downPaymentPercent.addEventListener('input', () => {
        syncDownFromPct();
        calculateMortgage();
      });
    }

    // Input listeners for real-time recalculation
    [interestRateInput, loanTermSelect, startMonthSelect, startYearInput, propertyTaxInput, pmiRateInput, homeInsuranceInput, hoaFeeInput, loanTypeSelect, buyRefiSelect].forEach(elem => {
      if (elem) elem.addEventListener('input', calculateMortgage);
    });

    // Calculate Button Click
    if (calculateBtn) {
      calculateBtn.addEventListener('click', (e) => {
        e.preventDefault();
        calculateMortgage();
        const summaryCard = document.getElementById('summaryCardSection');
        if (summaryCard) {
          summaryCard.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Schedule View Toggles
    if (viewToggleAnnual && viewToggleMonthly) {
      viewToggleAnnual.addEventListener('click', () => {
        isAnnualView = true;
        viewToggleAnnual.classList.add('active');
        viewToggleMonthly.classList.remove('active');
        renderAmortizationTable();
      });
      viewToggleMonthly.addEventListener('click', () => {
        isAnnualView = false;
        viewToggleMonthly.classList.add('active');
        viewToggleAnnual.classList.remove('active');
        renderAmortizationTable();
      });
    }

    // CSV Export
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => {
        if (!currentSchedule.length) return;
        let csv = 'Payment Number,Date,Principal Paid,Interest Paid,Taxes & Fees,Total Interest,Remaining Balance\n';
        currentSchedule.forEach((r) => {
          csv += `${r.num},"${r.dateStr}",${r.principal.toFixed(2)},${r.interest.toFixed(2)},${r.taxesAndFees.toFixed(2)},${r.totalInterest.toFixed(2)},${r.balance.toFixed(2)}\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `Mortgage_Amortization_Schedule.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }

    // Initialize DTI event listeners
    initDtiHandlers();
  }

  // ==========================================
  // DEBT-TO-INCOME (DTI) CALCULATOR ENGINE
  // ==========================================

  function calculateDTI() {
    const incomeModeSelect = document.getElementById('dtiIncomeMode');
    const grossIncomeInput = document.getElementById('dtiGrossIncome');
    const extraIncomeInput = document.getElementById('dtiExtraIncome');
    const mortgagePIInput = document.getElementById('dtiMortgagePI');
    const propTaxInsInput = document.getElementById('dtiPropTaxIns');
    const hoaFeeInput = document.getElementById('dtiHoaFee');
    const creditCardsInput = document.getElementById('dtiCreditCards');
    const autoLoansInput = document.getElementById('dtiAutoLoans');
    const studentLoansInput = document.getElementById('dtiStudentLoans');
    const otherLoansInput = document.getElementById('dtiOtherLoans');

    if (!grossIncomeInput || !document.getElementById('dtiFrontEndValue')) return;

    const isAnnual = incomeModeSelect && incomeModeSelect.value === 'annual';
    let rawGrossIncome = parseFloat(grossIncomeInput.value) || 0;
    const grossMonthlyIncome = isAnnual ? (rawGrossIncome / 12) : rawGrossIncome;
    const extraMonthlyIncome = parseFloat(extraIncomeInput ? extraIncomeInput.value : 0) || 0;
    const totalMonthlyIncome = Math.max(0, grossMonthlyIncome + extraMonthlyIncome);

    // Housing Debt
    const mortgagePI = parseFloat(mortgagePIInput ? mortgagePIInput.value : 0) || 0;
    const propTaxIns = parseFloat(propTaxInsInput ? propTaxInsInput.value : 0) || 0;
    const dtiHoa = parseFloat(hoaFeeInput ? hoaFeeInput.value : 0) || 0;
    const totalHousingDebt = Math.max(0, mortgagePI + propTaxIns + dtiHoa);

    // Non-Housing Debt
    const creditCards = parseFloat(creditCardsInput ? creditCardsInput.value : 0) || 0;
    const autoLoans = parseFloat(autoLoansInput ? autoLoansInput.value : 0) || 0;
    const studentLoans = parseFloat(studentLoansInput ? studentLoansInput.value : 0) || 0;
    const otherLoans = parseFloat(otherLoansInput ? otherLoansInput.value : 0) || 0;
    const totalNonHousingDebt = Math.max(0, creditCards + autoLoans + studentLoans + otherLoans);

    const totalDebt = totalHousingDebt + totalNonHousingDebt;

    // Percent Ratios
    let frontEndDTI = 0;
    let backEndDTI = 0;
    if (totalMonthlyIncome > 0) {
      frontEndDTI = (totalHousingDebt / totalMonthlyIncome) * 100;
      backEndDTI = (totalDebt / totalMonthlyIncome) * 100;
    }

    // Update Ratio Badges
    const frontEndEl = document.getElementById('dtiFrontEndValue');
    const backEndEl = document.getElementById('dtiBackEndValue');
    if (frontEndEl) frontEndEl.textContent = `${frontEndDTI.toFixed(2)}%`;
    if (backEndEl) backEndEl.textContent = `${backEndDTI.toFixed(2)}%`;

    // Pointer position on visual scale bar (clamp between 0% and 100%)
    const pointer = document.getElementById('dtiPointer');
    const clampedPointerPos = Math.min(100, Math.max(0, backEndDTI));
    if (pointer) pointer.style.left = `${clampedPointerPos}%`;

    // Risk Assessment & Badge Updates (CFPB + Fannie Mae standards)
    const riskBadge = document.getElementById('dtiRiskBadge');
    const assessmentBox = document.getElementById('dtiAssessmentBox');

    if (riskBadge && assessmentBox) {
      if (backEndDTI <= 36) {
        riskBadge.textContent = 'LOW RISK (EXCELLENT)';
        riskBadge.style.background = '#28a745';
        riskBadge.style.color = '#FFFFFF';
        assessmentBox.style.background = 'rgba(40, 167, 69, 0.08)';
        assessmentBox.style.borderLeftColor = '#28a745';
        assessmentBox.innerHTML = `<strong>CFPB & Fannie Mae Guidance:</strong> Your Back-End DTI of <strong>${backEndDTI.toFixed(2)}%</strong> is in the ideal range (&le;36%). You meet standard conventional mortgage underwriting requirements and are positioned for prime interest rates.`;
      } else if (backEndDTI <= 43) {
        riskBadge.textContent = 'MODERATE RISK (STANDARD)';
        riskBadge.style.background = '#ffc107';
        riskBadge.style.color = '#111111';
        assessmentBox.style.background = 'rgba(255, 193, 7, 0.1)';
        assessmentBox.style.borderLeftColor = '#ffc107';
        assessmentBox.innerHTML = `<strong>CFPB & Fannie Mae Guidance:</strong> Your Back-End DTI of <strong>${backEndDTI.toFixed(2)}%</strong> is within the standard Qualified Mortgage (QM) ceiling (43%). You qualify for conventional financing, though lowering non-housing debt will grant better rate options.`;
      } else if (backEndDTI <= 50) {
        riskBadge.textContent = 'HIGH RISK (FANNIE MAE AU)';
        riskBadge.style.background = '#fd7e14';
        riskBadge.style.color = '#FFFFFF';
        assessmentBox.style.background = 'rgba(253, 126, 20, 0.1)';
        assessmentBox.style.borderLeftColor = '#fd7e14';
        assessmentBox.innerHTML = `<strong>CFPB & Fannie Mae Guidance:</strong> Your Back-End DTI of <strong>${backEndDTI.toFixed(2)}%</strong> exceeds standard limits (43%), but can be approved under <strong>Fannie Mae Desktop Underwriter®</strong> automated underwriting if you possess strong compensating factors (high credit score, strong cash reserves).`;
      } else {
        riskBadge.textContent = 'CRITICAL (EXCEEDS QM CEILING)';
        riskBadge.style.background = '#dc3545';
        riskBadge.style.color = '#FFFFFF';
        assessmentBox.style.background = 'rgba(220, 53, 69, 0.1)';
        assessmentBox.style.borderLeftColor = '#dc3545';
        assessmentBox.innerHTML = `<strong>CFPB & Fannie Mae Guidance:</strong> Your Back-End DTI of <strong>${backEndDTI.toFixed(2)}%</strong> exceeds maximum mortgage underwriting limits (>50%). Consider paying off existing credit cards or auto loans to reduce your recurring monthly debt prior to loan application.`;
      }
    }

    // Monthly Income & Cash Flow Allocation Breakdown
    const stackHousing = document.getElementById('stackHousing');
    const stackDebts = document.getElementById('stackDebts');
    const stackRemaining = document.getElementById('stackRemaining');
    const lblStackHousing = document.getElementById('lblStackHousing');
    const lblStackDebts = document.getElementById('lblStackDebts');
    const lblStackRemaining = document.getElementById('lblStackRemaining');
    const dtiTotalIncomeLabel = document.getElementById('dtiTotalIncomeLabel');
    const dtiAllocationTitle = document.getElementById('dtiAllocationTitle');
    const dtiNetCashBox = document.getElementById('dtiNetCashBox');
    const dotRemaining = document.getElementById('dotRemaining');

    const netCashFlow = totalMonthlyIncome - totalDebt;

    if (totalDebt > totalMonthlyIncome && totalDebt > 0) {
      // OVER BUDGET / DEFICIT MODE (Debt > Income)
      // Visual bar represents proportion of total monthly debt
      const debtHousingPct = (totalHousingDebt / totalDebt) * 100;
      const debtOtherPct = (totalNonHousingDebt / totalDebt) * 100;

      if (stackHousing) stackHousing.style.width = `${debtHousingPct}%`;
      if (stackDebts) stackDebts.style.width = `${debtOtherPct}%`;
      if (stackRemaining) stackRemaining.style.width = `0%`;

      if (dtiAllocationTitle) {
        dtiAllocationTitle.innerHTML = `⚠️ <strong style="color:#dc3545;">Total Debts (${fmt(totalDebt)}) Exceed Gross Income (${fmt(totalMonthlyIncome)}):</strong> Visualizing debt obligation split:`;
      }
      if (lblStackHousing) lblStackHousing.textContent = `${fmt(totalHousingDebt)} (${debtHousingPct.toFixed(1)}% of debt)`;
      if (lblStackDebts) lblStackDebts.textContent = `${fmt(totalNonHousingDebt)} (${debtOtherPct.toFixed(1)}% of debt)`;

      if (dotRemaining) dotRemaining.style.background = '#dc3545';
      if (lblStackRemaining) {
        lblStackRemaining.innerHTML = `<span style="color:#dc3545;">-${fmt(Math.abs(netCashFlow))} (Deficit)</span>`;
      }

      if (dtiNetCashBox) {
        dtiNetCashBox.style.background = 'rgba(220, 53, 69, 0.1)';
        dtiNetCashBox.style.color = '#dc3545';
        dtiNetCashBox.style.border = '1px solid rgba(220, 53, 69, 0.3)';
        dtiNetCashBox.innerHTML = `🚨 <strong>Monthly Deficit Warning:</strong> Total recurring debts exceed monthly income by <strong>-${fmt(Math.abs(netCashFlow))}</strong> (Back-End DTI: ${backEndDTI.toFixed(1)}%). Zero income remains for daily living or taxes.`;
      }
    } else {
      // BALANCED / POSITIVE CASH FLOW MODE (Debt <= Income)
      let housingPct = 0;
      let debtsPct = 0;
      let remainingPct = 100;

      if (totalMonthlyIncome > 0) {
        housingPct = (totalHousingDebt / totalMonthlyIncome) * 100;
        debtsPct = (totalNonHousingDebt / totalMonthlyIncome) * 100;
        remainingPct = Math.max(0, 100 - housingPct - debtsPct);
      }

      if (stackHousing) stackHousing.style.width = `${housingPct}%`;
      if (stackDebts) stackDebts.style.width = `${debtsPct}%`;
      if (stackRemaining) stackRemaining.style.width = `${remainingPct}%`;

      if (dtiAllocationTitle) {
        dtiAllocationTitle.innerHTML = `Visualizing how every dollar of your gross monthly income (<strong id="dtiTotalIncomeLabel">${fmt(totalMonthlyIncome)}</strong>) is distributed:`;
      }
      if (lblStackHousing) lblStackHousing.textContent = `${fmt(totalHousingDebt)} (${housingPct.toFixed(1)}%)`;
      if (lblStackDebts) lblStackDebts.textContent = `${fmt(totalNonHousingDebt)} (${debtsPct.toFixed(1)}%)`;

      if (dotRemaining) dotRemaining.style.background = '#2E7D32';
      if (lblStackRemaining) {
        lblStackRemaining.textContent = `${fmt(netCashFlow)} (${remainingPct.toFixed(1)}%)`;
      }

      if (dtiNetCashBox) {
        dtiNetCashBox.style.background = 'rgba(40, 167, 69, 0.08)';
        dtiNetCashBox.style.color = '#2E7D32';
        dtiNetCashBox.style.border = '1px solid rgba(40, 167, 69, 0.2)';
        dtiNetCashBox.innerHTML = `✅ <strong>Net Surplus Cash Flow:</strong> <strong>${fmt(netCashFlow)}/mo</strong> (${remainingPct.toFixed(1)}% of income) available for taxes, groceries, and savings after debts.`;
      }
    }

    if (dtiTotalIncomeLabel) dtiTotalIncomeLabel.textContent = fmt(totalMonthlyIncome);

    // Recommended Housing Budget Limits
    const dtiMaxHousingFront = document.getElementById('dtiMaxHousingFront');
    const dtiMaxHousingBack = document.getElementById('dtiMaxHousingBack');
    const dtiMaxHousingFrontSub = document.getElementById('dtiMaxHousingFrontSub');
    const dtiMaxHousingBackSub = document.getElementById('dtiMaxHousingBackSub');

    // 28% Front-End
    const maxTotalFrontHousing = totalMonthlyIncome * 0.28;
    const taxesAndOtherHousingFees = propTaxIns + dtiHoa;
    const maxMortgagePIFront = Math.max(0, maxTotalFrontHousing - taxesAndOtherHousingFees);

    // 36% Back-End
    const maxTotalBackHousing = Math.max(0, (totalMonthlyIncome * 0.36) - totalNonHousingDebt);
    const maxMortgagePIBack = Math.max(0, maxTotalBackHousing - taxesAndOtherHousingFees);

    if (dtiMaxHousingFront) dtiMaxHousingFront.textContent = `${fmt(maxTotalFrontHousing)} / mo`;
    if (dtiMaxHousingFrontSub) {
      if (taxesAndOtherHousingFees > 0) {
        dtiMaxHousingFrontSub.innerHTML = `Max Mortgage P&I: <strong>${fmt(maxMortgagePIFront)} / mo</strong> <br><span style="color:#777;">(after ${fmt(taxesAndOtherHousingFees)} taxes & ins)</span>`;
      } else {
        dtiMaxHousingFrontSub.innerHTML = `Max Mortgage P&I: <strong>${fmt(maxTotalFrontHousing)} / mo</strong>`;
      }
    }

    if (dtiMaxHousingBack) dtiMaxHousingBack.textContent = `${fmt(maxTotalBackHousing)} / mo`;
    if (dtiMaxHousingBackSub) {
      if (totalNonHousingDebt >= (totalMonthlyIncome * 0.36)) {
        dtiMaxHousingBackSub.innerHTML = `<span style="color:#dc3545; font-weight:600;">⚠️ Non-housing debts (${fmt(totalNonHousingDebt)}) already exceed 36% total debt budget (${fmt(totalMonthlyIncome * 0.36)}).</span>`;
      } else if (taxesAndOtherHousingFees > 0) {
        dtiMaxHousingBackSub.innerHTML = `Max Mortgage P&I: <strong>${fmt(maxMortgagePIBack)} / mo</strong> <br><span style="color:#777;">(after ${fmt(taxesAndOtherHousingFees)} taxes & ins)</span>`;
      } else {
        dtiMaxHousingBackSub.innerHTML = `Max Mortgage P&I: <strong>${fmt(maxTotalBackHousing)} / mo</strong>`;
      }
    }
  }

  function initDtiHandlers() {
    const dtiCalcBtn = document.getElementById('dtiCalcBtn');
    const dtiIncomeMode = document.getElementById('dtiIncomeMode');
    const lblDtiGrossIncome = document.getElementById('lblDtiGrossIncome');

    const dtiInputs = [
      'dtiGrossIncome', 'dtiExtraIncome', 'dtiMortgagePI', 'dtiPropTaxIns',
      'dtiHoaFee', 'dtiCreditCards', 'dtiAutoLoans', 'dtiStudentLoans', 'dtiOtherLoans'
    ];

    dtiInputs.forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('input', calculateDTI);
      }
    });

    if (dtiIncomeMode) {
      dtiIncomeMode.addEventListener('change', () => {
        if (lblDtiGrossIncome) {
          lblDtiGrossIncome.textContent = dtiIncomeMode.value === 'annual' ? 'Gross Annual Salary ($):' : 'Gross Monthly Salary ($):';
        }
        calculateDTI();
      });
    }

    if (dtiCalcBtn) {
      dtiCalcBtn.addEventListener('click', (e) => {
        e.preventDefault();
        calculateDTI();
      });
    }

    // Initial DTI calculation on load
    calculateDTI();
  }

  // Global Tab Switcher Function
  window.switchCalcTab = function (tabName) {
    const mortgageView = document.getElementById('mortgageCalculatorView');
    const dtiView = document.getElementById('dtiCalculatorView');
    const btnMortgage = document.getElementById('tabBtnMortgage');
    const btnDti = document.getElementById('tabBtnDti');

    if (tabName === 'dti') {
      if (mortgageView) mortgageView.style.display = 'none';
      if (dtiView) dtiView.style.display = 'block';
      if (btnMortgage) btnMortgage.classList.remove('active');
      if (btnDti) btnDti.classList.add('active');
      calculateDTI();
    } else {
      if (dtiView) dtiView.style.display = 'none';
      if (mortgageView) mortgageView.style.display = 'block';
      if (btnDti) btnDti.classList.remove('active');
      if (btnMortgage) btnMortgage.classList.add('active');
    }
  };

  // DOM Ready
  document.addEventListener('DOMContentLoaded', () => {
    initEventHandlers();
    calculateMortgage();
  });
})();

