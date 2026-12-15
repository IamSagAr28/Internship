<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mortgage Calculator Indiana | Mortgage & DTI Calculator</title>
  <meta name="description" content="Estimate monthly mortgage payments, property taxes, PMI, insurance, and DTI with our Indiana Mortgage Calculator. Plan your home purchase with confidence.">
  <meta name="keywords" content="Mortgage Calculator Indiana, Indiana Mortgage Calculator, Mortgage Payment Calculator Indiana, Indiana Mortgage Payment Calculator">
  <link rel="canonical" href="{{ url('/mortgage-calculator') }}">
  <meta property="og:title" content="Mortgage Calculator Indiana | Mortgage & DTI Calculator">
  <meta property="og:description" content="Estimate monthly mortgage payments, property taxes, PMI, insurance, and DTI with our Indiana Mortgage Calculator. Plan your home purchase with confidence.">
  <meta property="og:url" content="{{ url('/mortgage-calculator') }}">
  <meta property="og:type" content="website">
  @include('link')
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
    }
    .calc-section-wrap {
      background: var(--parchment);
      padding: 60px 0 80px;
    }
    .calc-container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 20px;
      width: 100%;
    }

    /* SUB-NAV CALCULATOR TABS */
    .calc-nav-tabs {
      display: flex;
      justify-content: center;
      gap: 14px;
      margin-bottom: 36px;
      flex-wrap: wrap;
    }
    .calc-nav-btn {
      padding: 13px 26px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.02rem;
      border: 2px solid var(--pine);
      background: #FFFFFF;
      color: var(--pine);
      cursor: pointer;
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    .calc-nav-btn:hover {
      background: rgba(28, 43, 34, 0.05);
      transform: translateY(-2px);
    }
    .calc-nav-btn.active {
      background: var(--pine);
      color: #F6F2E9;
      box-shadow: 0 6px 18px rgba(28, 43, 34, 0.25);
    }

    /* TOP AMORTIZATION BAR CHART STYLING */
    .top-chart-card {
      background: #004B6E;
      background: linear-gradient(180deg, #0B3C5D 0%, #1D2731 100%);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.25);
      margin-bottom: 40px;
      color: #ffffff;
      border: 1px solid rgba(201, 168, 76, 0.3);
      position: relative;
    }
    .chart-header-bar {
      background: rgba(0, 0, 0, 0.25);
      padding: 16px 24px;
      font-size: 1.1rem;
      font-weight: 700;
      font-family: var(--font-display);
      letter-spacing: 0.04em;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .chart-legend-row {
      display: flex;
      gap: 18px;
      font-size: 0.82rem;
      font-family: var(--font-body);
      font-weight: 500;
      flex-wrap: wrap;
    }
    .legend-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      margin-right: 4px;
      vertical-align: middle;
    }
    .dot-taxes { background: #70B8E8; }
    .dot-interest { background: #2176AE; }
    .dot-principal { background: #0C4767; }
    .dot-balance { background: #F6F2E9; border: 2px solid #1C2B22; }

    .chart-scroll-wrap {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .chart-body-wrap {
      display: flex;
      padding: 24px 20px 32px;
      height: 270px;
      position: relative;
      align-items: flex-end;
      box-sizing: border-box;
      width: 100%;
    }
    .y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.7);
      padding-bottom: 24px;
      flex-shrink: 0;
    }
    .left-axis { text-align: right; padding-right: 12px; min-width: 44px; }
    .right-axis { text-align: left; padding-left: 12px; min-width: 44px; }

    .chart-bars-stage {
      flex: 1;
      height: 100%;
      position: relative;
      display: flex;
      align-items: flex-end;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    .chart-bar-col {
      position: absolute;
      bottom: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      cursor: pointer;
      touch-action: manipulation;
    }
    .chart-bar-col.bar-selected .chart-stacked-bar {
      outline: 2px solid #C9A84C;
      box-shadow: 0 0 10px rgba(201, 168, 76, 0.8);
      filter: brightness(1.2);
    }
    .chart-stacked-bar {
      width: 80%;
      display: flex;
      flex-direction: column-reverse;
      border-radius: 3px 3px 0 0;
      overflow: hidden;
      transition: height 0.4s ease, filter 0.2s ease;
    }
    .bar-segment { width: 100%; }
    .bar-taxes { background: #70B8E8; }
    .bar-interest { background: #2176AE; }
    .bar-principal { background: #0C4767; }

    .chart-year-label {
      position: absolute;
      bottom: -22px;
      font-size: 0.72rem;
      color: rgba(255, 255, 255, 0.8);
      white-space: nowrap;
      pointer-events: none;
    }
    .balance-line-svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .chart-selected-info-bar {
      background: rgba(0, 0, 0, 0.35);
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      padding: 10px 18px;
      font-size: 0.82rem;
      color: #F6F2E9;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px 16px;
      text-align: center;
      min-height: 42px;
      line-height: 1.4;
    }
    .chart-mobile-scroll-hint {
      display: none;
      background: rgba(201, 168, 76, 0.15);
      color: #E5C478;
      font-size: 0.75rem;
      font-weight: 600;
      text-align: center;
      padding: 7px 12px;
      border-top: 1px dashed rgba(201, 168, 76, 0.3);
    }

    /* Hover Tooltip */
    #chartTooltip {
      position: absolute;
      display: none;
      background: #1C2B22;
      border: 1px solid var(--clay);
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.8rem;
      line-height: 1.5;
      z-index: 100;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      max-width: 240px;
    }

    /* MAIN CALCULATOR GRID */
    .calc-grid {
      display: grid;
      grid-template-columns: 420px 1fr;
      gap: 36px;
      align-items: start;
    }

    .calc-form-card {
      background: #F4F4F4;
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      border: 1px solid #E0E0E0;
    }
    .calc-form-card-title {
      font-family: var(--font-display);
      color: var(--pine);
      margin-bottom: 20px;
      font-size: 1.3rem;
    }

    .calc-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
      gap: 12px;
    }
    .calc-row label {
      font-size: 0.88rem;
      font-weight: 600;
      color: #333333;
      flex: 1;
      min-width: 0;
      line-height: 1.35;
    }
    .calc-input-box {
      width: 150px;
      padding: 9px 12px;
      border: 1px solid #CCCCCC;
      border-radius: 6px;
      font-size: 0.95rem;
      font-weight: 600;
      color: #111111;
      background: #FFFFFF;
      text-align: right;
      flex-shrink: 0;
      touch-action: manipulation;
    }
    .calc-input-box:focus {
      border-color: #007BFF;
      outline: none;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.15);
    }
    /* Hide native number input spinners for clean alignment */
    input[type="number"]::-webkit-outer-spin-button,
    input[type="number"]::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    input[type="number"] {
      -moz-appearance: textfield;
    }

    .calc-date-group {
      display: flex;
      gap: 5px;
      width: 145px;
      flex-shrink: 0;
    }
    .calc-date-group select.date-month {
      width: calc(50% - 2.5px);
      padding: 9px 4px;
      text-align: center;
      cursor: pointer;
    }
    .calc-date-group input.date-year {
      width: calc(50% - 2.5px);
      padding: 9px 4px;
      text-align: center;
    }

    .btn-calculate {
      width: 100%;
      padding: 14px;
      background: linear-gradient(180deg, #0088CC 0%, #005588 100%);
      color: #FFFFFF;
      font-weight: 700;
      font-size: 1.05rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 136, 204, 0.3);
      transition: all 0.2s;
      margin-top: 20px;
      touch-action: manipulation;
    }
    .btn-calculate:hover {
      background: linear-gradient(180deg, #0099DD 0%, #006699 100%);
      box-shadow: 0 6px 16px rgba(0, 136, 204, 0.4);
    }

    /* REPAYMENT SUMMARY CARD */
    .summary-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 32px;
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.06);
      border: 1px solid #E0E0E0;
    }
    .summary-title {
      font-family: var(--font-display);
      font-size: 1.45rem;
      color: var(--pine);
      margin-bottom: 14px;
      border-bottom: 2px solid var(--clay);
      padding-bottom: 8px;
      line-height: 1.25;
    }
    .summary-disclaimer-tag {
      font-size: 0.78rem;
      color: #c9a84c;
      background: rgba(201,168,76,0.1);
      border: 1px dashed rgba(201,168,76,0.4);
      padding: 6px 12px;
      border-radius: 6px;
      margin-bottom: 20px;
      text-align: center;
      font-weight: 600;
      line-height: 1.35;
    }
    .summary-metrics-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px 20px;
    }
    .summary-item {
      background: #FAF9F6;
      border: 1px solid #ECE7DE;
      border-radius: 10px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column-reverse;
      justify-content: center;
      transition: transform 0.2s ease;
    }
    .summary-item-hero {
      grid-column: 1 / -1;
      background: linear-gradient(135deg, rgba(11,60,93,0.07) 0%, rgba(201,168,76,0.14) 100%);
      border: 2px solid rgba(201,168,76,0.45);
      border-radius: 12px;
      padding: 22px 20px;
      text-align: center;
      align-items: center;
      box-shadow: 0 4px 15px rgba(0,0,0,0.03);
    }
    .summary-item-hero strong {
      font-size: 2.3rem !important;
      color: #0B3C5D !important;
      line-height: 1.1;
      margin: 6px 0;
      font-family: var(--font-display);
      display: block;
    }
    .hero-metric-label {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 700;
      color: var(--pine);
      display: block;
    }
    .hero-metric-sub {
      font-size: 0.78rem;
      color: #555555;
      margin-top: 4px;
      display: block;
    }
    .summary-item label {
      font-size: 0.75rem;
      color: #666666;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      display: block;
      margin-top: 4px;
      line-height: 1.3;
    }
    .summary-item strong {
      font-size: 1.25rem;
      color: var(--pine);
      font-family: var(--font-display);
      word-break: break-word;
      line-height: 1.2;
      display: block;
    }

    .legal-disclaimer-box {
      margin-top: 24px;
      padding: 14px 18px;
      background: rgba(0, 0, 0, 0.03);
      border-left: 3px solid #c9a84c;
      border-radius: 6px;
      font-size: 0.76rem;
      color: #666;
      line-height: 1.5;
    }
    .consultation-box {
      margin-top: 32px;
      background: linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(28,43,34,0.05) 100%);
      border-radius: 14px;
      padding: 24px;
      border: 1px solid rgba(201, 168, 76, 0.3);
      text-align: center;
    }
    .consultation-box h4 {
      font-family: var(--font-display);
      color: var(--pine);
      margin-bottom: 8px;
      font-size: 1.15rem;
    }
    .consultation-box p {
      font-size: 0.88rem;
      color: var(--ink-soft);
      margin-bottom: 16px;
      line-height: 1.45;
    }
    .consultation-btn-group {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .consultation-btn-group a {
      padding: 10px 18px;
      font-size: 0.85rem;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* AMORTIZATION TABLE STYLING */
    .amort-schedule-card {
      margin-top: 48px;
      background: #FFFFFF;
    }
    .amort-header-flex {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 20px;
    }
    .amort-section-title {
      font-family: var(--font-display);
      color: var(--pine);
      margin-bottom: 4px;
      font-size: 1.4rem;
    }
    .amort-section-sub {
      font-size: 0.88rem;
      color: #666;
      margin: 0;
    }
    .amort-controls-row {
      display: flex;
      gap: 12px;
      align-items: center;
      flex-wrap: wrap;
    }
    .toggle-group {
      display: inline-flex;
      background: #FAF9F6;
      padding: 4px;
      border-radius: 10px;
      border: 1px solid rgba(0,0,0,0.1);
    }
    .toggle-btn {
      padding: 8px 18px;
      border-radius: 6px;
      border: none;
      background: transparent;
      font-size: 0.85rem;
      font-weight: 600;
      color: #666;
      cursor: pointer;
      transition: all 0.2s;
      touch-action: manipulation;
    }
    .toggle-btn.active {
      background: var(--pine);
      color: var(--clay);
    }
    .btn-export {
      padding: 9px 18px;
      font-size: 0.82rem;
      border-radius: 8px;
      touch-action: manipulation;
    }
    .mobile-table-hint {
      display: none;
      background: rgba(11, 60, 93, 0.06);
      color: #0B3C5D;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 6px;
      margin-bottom: 12px;
      text-align: center;
    }
    .table-container {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      max-height: 480px;
      border-radius: 12px;
      border: 1px solid rgba(0,0,0,0.1);
      width: 100%;
    }
    .amort-table {
      width: 100%;
      min-width: 540px;
      border-collapse: collapse;
      font-size: 0.88rem;
    }
    .amort-table th {
      position: sticky;
      top: 0;
      background: var(--pine);
      color: #F6F2E9;
      padding: 12px 16px;
      font-weight: 600;
      font-size: 0.82rem;
      text-transform: uppercase;
      z-index: 2;
      white-space: nowrap;
    }
    .amort-table td {
      padding: 10px 16px;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      white-space: nowrap;
    }

    /* DTI CALCULATOR STYLING */
    .dti-section-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 36px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      border: 1px solid #E0E0E0;
      margin-top: 36px;
    }
    .dti-header-banner {
      margin-bottom: 28px;
      border-bottom: 2px solid var(--clay);
      padding-bottom: 16px;
    }
    .dti-title {
      font-family: var(--font-display);
      color: var(--pine);
      margin-bottom: 8px;
      font-size: 1.8rem;
    }
    .dti-subtitle {
      font-size: 0.95rem;
      color: #555555;
      margin: 0;
      line-height: 1.5;
    }
    .dti-grid {
      display: grid;
      grid-template-columns: 440px 1fr;
      gap: 36px;
      align-items: start;
    }
    .dti-category-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--pine);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 20px 0 12px 0;
      padding-bottom: 6px;
      border-bottom: 2px solid var(--clay);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .dti-category-title:first-of-type {
      margin-top: 0;
    }
    .dti-label-sub {
      display: block;
      font-weight: 400;
      font-size: 0.75rem;
      color: #777777;
    }

    .dti-results-col {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    .dti-metrics-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }
    .dti-metric-badge {
      background: #FAF9F6;
      border-radius: 12px;
      padding: 18px 16px;
      border: 1px solid #E5E0D8;
      text-align: center;
    }
    .dti-badge-label {
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #666;
      font-weight: 700;
      display: block;
    }
    .dti-metric-value {
      font-size: 2.1rem;
      font-weight: 800;
      font-family: var(--font-display);
      margin: 6px 0;
      line-height: 1.1;
      word-break: break-word;
    }
    .dti-badge-status {
      font-size: 0.78rem;
      color: #444;
    }

    .dti-gauge-wrap {
      background: #F8FAFC;
      border-radius: 14px;
      padding: 22px;
      border: 1px solid #E2E8F0;
    }
    .dti-gauge-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    .dti-gauge-title {
      margin: 0;
      font-family: var(--font-display);
      color: var(--pine);
      font-size: 1.1rem;
    }
    .dti-risk-badge {
      background: #28a745;
      color: #FFF;
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.78rem;
      display: inline-block;
      white-space: nowrap;
    }
    .dti-bar-bg {
      height: 18px;
      background: linear-gradient(to right, #28a745 0%, #28a745 36%, #ffc107 36.1%, #ffc107 43%, #fd7e14 43.1%, #fd7e14 50%, #dc3545 50.1%, #dc3545 100%);
      border-radius: 10px;
      position: relative;
      margin: 18px 0 10px 0;
    }
    .dti-bar-pointer {
      position: absolute;
      top: -6px;
      left: 0%;
      width: 14px;
      height: 30px;
      background: #111;
      border: 2px solid #FFF;
      border-radius: 4px;
      transform: translateX(-50%);
      transition: left 0.4s ease;
      box-shadow: 0 4px 8px rgba(0,0,0,0.3);
    }
    .dti-scale-markers {
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #666;
      font-weight: 600;
      gap: 2px;
    }
    .marker-mobile { display: none; }
    .marker-full { display: inline; }

    .dti-assessment-box {
      margin-top: 18px;
      padding: 14px 18px;
      background: rgba(40, 167, 69, 0.08);
      border-left: 4px solid #28a745;
      border-radius: 8px;
      font-size: 0.85rem;
      color: #222;
      line-height: 1.5;
    }

    .dti-allocation-wrap {
      background: #FFFFFF;
      border-radius: 14px;
      padding: 22px;
      border: 1px solid #E0E0E0;
    }
    .dti-sub-card-title {
      margin: 0 0 10px 0;
      font-family: var(--font-display);
      color: var(--pine);
      font-size: 1.1rem;
    }
    .dti-allocation-subtitle {
      font-size: 0.82rem;
      color: #666;
      margin-bottom: 12px;
      line-height: 1.4;
    }
    .dti-income-stack {
      display: flex;
      height: 24px;
      border-radius: 8px;
      overflow: hidden;
      margin-top: 10px;
      box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
    }
    .dti-stack-part {
      transition: width 0.4s ease;
      height: 100%;
    }
    .bg-housing { background: #0B3C5D; }
    .bg-debts { background: #C9A84C; }
    .bg-remaining { background: #2E7D32; }

    .dti-stack-legend {
      display: flex;
      gap: 14px;
      font-size: 0.78rem;
      font-weight: 600;
      margin-top: 14px;
      flex-wrap: wrap;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .legend-box {
      width: 12px;
      height: 12px;
      border-radius: 3px;
      display: inline-block;
      flex-shrink: 0;
    }
    .dti-net-cash-box {
      margin-top: 14px;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 600;
      line-height: 1.4;
    }

    .dti-budget-wrap {
      background: #FAF9F6;
      border-radius: 14px;
      padding: 22px;
      border: 1px solid #E5E0D8;
    }
    .dti-budget-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 12px;
    }
    .dti-budget-card {
      background: #FFF;
      padding: 16px;
      border-radius: 10px;
      border: 1px solid #E0E0E0;
    }
    .dti-budget-label {
      font-size: 0.75rem;
      color: #666;
      text-transform: uppercase;
      font-weight: 700;
      display: block;
      line-height: 1.3;
    }
    .dti-budget-amount {
      font-size: 1.35rem;
      font-family: var(--font-display);
      display: block;
      margin: 6px 0 2px 0;
    }
    .dti-budget-sub {
      font-size: 0.74rem;
      color: #555;
      margin-top: 4px;
      line-height: 1.35;
    }

    /* ================================================= */
    /* RESPONSIVE MEDIA QUERIES (TABLETS & MOBILE)       */
    /* ================================================= */

    @media (max-width: 992px) {
      .calc-grid {
        grid-template-columns: 1fr;
        gap: 28px;
      }
      .dti-grid {
        grid-template-columns: 1fr;
        gap: 28px;
      }
    }

    @media (max-width: 768px) {
      .calc-section-wrap {
        padding: 30px 0 50px;
      }
      .calc-container {
        padding: 0 14px;
      }
      .calc-nav-tabs {
        gap: 10px;
        margin-bottom: 22px;
      }
      .calc-nav-btn {
        padding: 11px 16px;
        font-size: 0.92rem;
        flex: 1 1 calc(50% - 10px);
        text-align: center;
      }
      .calc-form-card {
        padding: 20px 16px;
        border-radius: 14px;
      }
      .calc-form-card-title {
        font-size: 1.2rem;
        margin-bottom: 16px;
      }
      .calc-row {
        margin-bottom: 14px;
        gap: 10px;
      }
      .calc-row label {
        font-size: 0.84rem;
      }
      .calc-input-box {
        width: 135px;
        font-size: 16px; /* Prevents auto-zoom in iOS Safari */
        padding: 8px 10px;
      }
      .calc-date-group {
        width: 135px;
      }
      .calc-date-group select.date-month,
      .calc-date-group input.date-year {
        font-size: 15px;
        padding: 8px 4px;
      }

      .summary-card {
        padding: 20px 16px;
        border-radius: 14px;
      }
      .summary-title {
        font-size: 1.25rem;
      }
      .summary-metrics-grid {
        grid-template-columns: 1fr 1fr;
        gap: 12px 10px;
      }
      .summary-item {
        padding: 12px 12px;
      }
      .summary-item strong {
        font-size: 1.12rem;
      }
      .summary-item label {
        font-size: 0.7rem;
      }
      .summary-item-hero {
        padding: 18px 14px;
      }
      .summary-item-hero strong {
        font-size: 1.9rem !important;
      }
      .hero-metric-label {
        font-size: 0.8rem;
      }

      .amort-schedule-card {
        margin-top: 32px;
      }
      .amort-header-flex {
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
      }
      .amort-controls-row {
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        gap: 10px;
      }
      .toggle-group {
        width: 100%;
        display: flex;
      }
      .toggle-btn {
        flex: 1;
        text-align: center;
        padding: 9px 12px;
        font-size: 0.82rem;
      }
      .btn-export {
        width: 100%;
        text-align: center;
        justify-content: center;
        padding: 11px 16px;
        font-size: 0.85rem;
      }
      .mobile-table-hint {
        display: block;
      }

      .dti-section-card {
        padding: 20px 14px;
        margin-top: 24px;
        border-radius: 14px;
      }
      .dti-title {
        font-size: 1.35rem;
      }
      .dti-subtitle {
        font-size: 0.85rem;
      }
      .dti-metrics-row {
        gap: 12px;
      }
      .dti-metric-badge {
        padding: 14px 10px;
      }
      .dti-metric-value {
        font-size: 1.65rem;
      }
      .dti-gauge-wrap,
      .dti-allocation-wrap,
      .dti-budget-wrap {
        padding: 18px 14px;
      }
      .marker-mobile { display: inline; }
      .marker-full { display: none; }
      .dti-scale-markers {
        font-size: 0.68rem;
      }
      .dti-budget-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .consultation-btn-group a {
        width: 100%;
      }
    }

    @media (max-width: 640px) {
      .chart-header-bar {
        padding: 14px 16px;
        font-size: 0.96rem;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .chart-legend-row {
        gap: 8px 12px;
        font-size: 0.74rem;
      }
      .chart-body-wrap {
        min-width: 520px;
        height: 240px;
        padding: 16px 12px 28px;
      }
      .chart-mobile-scroll-hint {
        display: block;
      }
      .chart-selected-info-bar {
        font-size: 0.78rem;
        padding: 8px 12px;
      }
    }

    @media (max-width: 520px) {
      .calc-nav-tabs {
        flex-direction: column;
        gap: 8px;
      }
      .calc-nav-btn {
        width: 100%;
        flex: 1 1 100%;
        font-size: 0.88rem;
        padding: 12px 14px;
      }
      .calc-row label {
        font-size: 0.82rem;
      }
      .calc-input-box {
        width: 132px;
        padding: 7px 8px;
      }
      .calc-date-group {
        width: 132px;
      }
      .calc-date-group select.date-month,
      .calc-date-group input.date-year {
        padding: 7px 2px;
        font-size: 14px;
      }
    }

    /* Prevent fixed header from overlapping hero and content on mobile */
    @media (max-width: 768px) {
      .top-bar {
        display: none !important;
      }
      .site-header {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        background: #1C1209 !important;
        height: 68px !important;
        padding: 8px 0 !important;
        z-index: 9999 !important;
      }
      .page-hero {
        padding-top: 115px !important;
        padding-bottom: 45px !important;
        min-height: auto !important;
        background-attachment: scroll !important;
      }
      .page-hero-inner {
        padding: 0 16px !important;
      }
      .page-hero-eyebrow {
        font-size: 0.70rem !important;
        padding: 4px 10px !important;
        margin-bottom: 10px !important;
      }
      .page-hero-title {
        font-size: 1.85rem !important;
        line-height: 1.25 !important;
        margin-bottom: 10px !important;
      }
      .page-hero-sub {
        font-size: 0.90rem !important;
        line-height: 1.55 !important;
        margin-bottom: 16px !important;
      }
      .breadcrumb-bar {
        font-size: 0.78rem !important;
      }
      .calc-section-wrap {
        padding: 30px 0 60px !important;
      }
    }

    @media (max-width: 340px) {
      .calc-container {
        padding: 0 8px;
      }
      .calc-form-card,
      .summary-card,
      .dti-section-card {
        padding: 14px 10px;
      }
      .calc-row {
        gap: 6px;
      }
      .calc-row label {
        font-size: 0.76rem;
      }
      .calc-input-box {
        width: 105px;
        font-size: 14px;
        padding: 6px 6px;
      }
      .calc-date-group {
        width: 105px;
      }
      .summary-metrics-grid {
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .dti-metrics-row {
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .summary-item-hero strong {
        font-size: 1.65rem !important;
      }
    }

    /* FAQ SECTION */
    .calc-faq-section {
      padding: 85px 0 95px;
      background: #FFFFFF;
      border-top: 1px solid rgba(0, 0, 0, 0.06);
    }
    .calc-faq-inner {
      max-width: 860px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .calc-faq-header {
      text-align: center;
      margin-bottom: 45px;
    }
    .calc-faq-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #C9A84C;
      margin-bottom: 12px;
    }
    .calc-faq-title {
      font-family: 'Fraunces', Georgia, serif;
      font-size: clamp(1.8rem, 3.2vw, 2.5rem);
      font-weight: 700;
      color: #1C1209;
      line-height: 1.25;
      margin: 0;
    }
    .calc-faq-list {
      margin-top: 30px;
    }
    .calc-faq-item {
      border-bottom: 1px solid rgba(0, 0, 0, 0.08);
      transition: all 0.2s ease;
    }
    .calc-faq-item:first-child {
      border-top: 1px solid rgba(0, 0, 0, 0.08);
    }
    .calc-faq-q {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      padding: 22px 4px;
      font-size: 1.05rem;
      font-weight: 700;
      color: #1C1209;
      cursor: pointer;
      user-select: none;
      transition: color 0.2s ease;
    }
    .calc-faq-q:hover {
      color: #C9A84C;
    }
    .calc-faq-icon {
      width: 32px;
      height: 32px;
      background: #FAF8F3;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background 0.25s ease, transform 0.25s ease;
    }
    .calc-faq-icon i {
      font-size: 0.78rem;
      color: #C9A84C;
      transition: transform 0.25s ease;
    }
    .calc-faq-item.open .calc-faq-icon {
      background: #F5E6C0;
    }
    .calc-faq-item.open .calc-faq-icon i {
      transform: rotate(45deg);
    }
    .calc-faq-a {
      font-size: 0.95rem;
      color: rgba(28, 18, 9, 0.75);
      line-height: 1.8;
      padding: 0 40px 22px 4px;
      display: none;
      margin: 0;
    }
    .calc-faq-item.open .calc-faq-a {
      display: block;
    }
  </style>
</head>
<body>
@include('header')

<!-- Tooltip element -->
<div id="chartTooltip"></div>

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/swg3.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Financial & Mortgage Tools</span>
    <h1 class="page-hero-title">Mortgage Calculator & DTI Calculator Indiana</h1>
    <p class="page-hero-sub">Calculate your monthly mortgage payments with our Mortgage Calculator Indiana & DTI Calculator. Estimate property taxes, PMI, insurance and debt-to-income ratio to plan your home purchase.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Mortgage Calculator Indiana</span>
    </div>
  </div>
</section>

<!-- ============ CALCULATOR SECTION ============ -->
<section class="calc-section-wrap">
  <div class="calc-container">

    <!-- SUB-NAVIGATION CALCULATOR SELECTOR -->
    <div class="calc-nav-tabs" id="calculatorNavTabs">
      <button type="button" class="calc-nav-btn active" id="tabBtnMortgage" onclick="switchCalcTab('mortgage')">
        <i class="fa-solid fa-calculator" style="color: #C9A84C;"></i> <span>Mortgage & Amortization</span>
      </button>
      <button type="button" class="calc-nav-btn" id="tabBtnDti" onclick="switchCalcTab('dti')">
        <i class="fa-solid fa-scale-balanced" style="color: #C9A84C;"></i> <span>Debt-to-Income (DTI)</span>
      </button>
    </div>

    <!-- WRAPPER FOR MORTGAGE CALCULATOR SECTION -->
    <div id="mortgageCalculatorView">
      <!-- TOP INTERACTIVE AMORTIZATION BAR CHART -->
      <div class="top-chart-card" id="topChartContainer">
        <!-- Chart rendered dynamically by JS -->
      </div>

      <!-- MAIN CALCULATOR GRID -->
      <div class="calc-grid">

        <!-- LEFT COLUMN: INPUTS -->
        <div class="calc-form-card">
          <h3 class="calc-form-card-title">Mortgage Inputs</h3>

          <!-- Home Value -->
          <div class="calc-row">
            <label for="homePrice">Home Value ($):</label>
            <input type="number" id="homePrice" class="calc-input-box" value="400000" step="5000" inputmode="decimal">
          </div>

          <!-- Down Payment -->
          <div class="calc-row">
            <label for="downPaymentDollars">Down Payment ($):</label>
            <input type="number" id="downPaymentDollars" class="calc-input-box" value="80000" step="1000" inputmode="decimal">
          </div>

          <div class="calc-row">
            <label for="downPaymentPercent">Down Payment (%):</label>
            <input type="number" id="downPaymentPercent" class="calc-input-box" value="20" step="0.5" inputmode="decimal">
          </div>

          <!-- Loan Amount (Calculated) -->
          <div class="calc-row">
            <label for="loanAmount">Loan Amount ($):</label>
            <input type="number" id="loanAmount" class="calc-input-box" value="320000" readonly style="background:#E9ECEF; cursor:not-allowed;">
          </div>

          <!-- Interest Rate -->
          <div class="calc-row">
            <label for="interestRate">Interest Rate (%):</label>
            <input type="number" id="interestRate" class="calc-input-box" value="5.98" step="0.125" inputmode="decimal">
          </div>

          <!-- Loan Term -->
          <div class="calc-row">
            <label for="loanTerm">Loan Term (years):</label>
            <select id="loanTerm" class="calc-input-box" style="cursor:pointer;">
              <option value="30" selected>30</option>
              <option value="20">20</option>
              <option value="15">15</option>
              <option value="10">10</option>
            </select>
          </div>

          <!-- Start Date -->
          <div class="calc-row">
            <label for="startMonth">Start Date:</label>
            <div class="calc-date-group">
              <select id="startMonth" class="calc-input-box date-month">
                <option value="1">Jan</option>
                <option value="2">Feb</option>
                <option value="3">Mar</option>
                <option value="4">Apr</option>
                <option value="5">May</option>
                <option value="6">Jun</option>
                <option value="7" selected>Jul</option>
                <option value="8">Aug</option>
                <option value="9">Sep</option>
                <option value="10">Oct</option>
                <option value="11">Nov</option>
                <option value="12">Dec</option>
              </select>
              <input type="number" id="startYear" class="calc-input-box date-year" value="2026" inputmode="numeric">
            </div>
          </div>

          <!-- Property Tax -->
          <div class="calc-row">
            <label for="propertyTax">Property Tax ($/yr):</label>
            <input type="number" id="propertyTax" class="calc-input-box" value="3000" step="100" inputmode="decimal">
          </div>

          <!-- PMI Rate -->
          <div class="calc-row">
            <label for="pmiRate">PMI (%):</label>
            <input type="number" id="pmiRate" class="calc-input-box" value="0.5" step="0.05" inputmode="decimal">
          </div>

          <!-- Home Insurance -->
          <div class="calc-row">
            <label for="homeInsurance">Home Ins ($/yr):</label>
            <input type="number" id="homeInsurance" class="calc-input-box" value="1500" step="100" inputmode="decimal">
          </div>

          <!-- Monthly HOA -->
          <div class="calc-row">
            <label for="hoaFee">Monthly HOA ($):</label>
            <input type="number" id="hoaFee" class="calc-input-box" value="0" step="25" inputmode="decimal">
          </div>

          <!-- Loan Type -->
          <div class="calc-row">
            <label for="loanType">Loan Type:</label>
            <select id="loanType" class="calc-input-box" style="cursor:pointer;">
              <option value="conventional" selected>Conventional</option>
              <option value="fha">FHA</option>
              <option value="va">VA</option>
              <option value="usda">USDA</option>
            </select>
          </div>

          <!-- Buy or Refi -->
          <div class="calc-row">
            <label for="buyRefi">Buy or Refi:</label>
            <select id="buyRefi" class="calc-input-box" style="cursor:pointer;">
              <option value="buy" selected>Buy</option>
              <option value="refi">Refi</option>
            </select>
          </div>

          <!-- Calculate Button -->
          <button type="button" id="calculateBtn" class="btn-calculate">Calculate</button>
        </div>

        <!-- RIGHT COLUMN: ESTIMATED MORTGAGE REPAYMENT SUMMARY -->
        <div class="summary-card" id="summaryCardSection">
          <h3 class="summary-title">Estimated Mortgage Repayment Summary</h3>
          <p class="summary-disclaimer-tag">
            *Conditions apply &middot; All figures shown are estimated projections
          </p>

          <div class="summary-metrics-grid">
            
            <!-- 1. Total Monthly Payment (HERO CARD) -->
            <div class="summary-item summary-item-hero">
              <span class="hero-metric-label">Estimated Total Monthly Payment</span>
              <strong id="sumTotalMonthly">$2,289.45</strong>
              <span class="hero-metric-sub">Principal, Interest, Taxes, Insurance & HOA</span>
            </div>

            <!-- 2. PMI -->
            <div class="summary-item">
              <strong id="sumPmiStatus">not required</strong>
              <label>PMI</label>
            </div>

            <!-- 3. Down Payment Amount -->
            <div class="summary-item">
              <strong id="sumDownDollars">$80,000.00</strong>
              <label>Down payment amount</label>
            </div>

            <!-- 4. Down Payment % -->
            <div class="summary-item">
              <strong id="sumDownPct">20.00%</strong>
              <label>Down payment %</label>
            </div>

            <!-- 5. Loan Pay-off Date -->
            <div class="summary-item">
              <strong id="sumPayoffDate">Jun, 2056</strong>
              <label>Loan pay-off date</label>
            </div>

            <!-- 6. Total Interest Paid -->
            <div class="summary-item">
              <strong id="sumTotalInterest">$369,201.62</strong>
              <label>Total Interest Paid</label>
            </div>

            <!-- 7. Monthly Tax Paid -->
            <div class="summary-item">
              <strong id="sumMonthlyTax">$250.00</strong>
              <label>Monthly Tax Paid</label>
            </div>

            <!-- 8. Total Tax Paid -->
            <div class="summary-item">
              <strong id="sumTotalTax">$90,000.00</strong>
              <label>Total Tax Paid</label>
            </div>

            <!-- 9. Monthly Home Insurance -->
            <div class="summary-item">
              <strong id="sumMonthlyIns">$125.00</strong>
              <label>Monthly Home Insurance</label>
            </div>

            <!-- 10. Total Home Insurance -->
            <div class="summary-item">
              <strong id="sumTotalIns">$45,000.00</strong>
              <label>Total Home Insurance</label>
            </div>

            <!-- 11. Annual Payment Amount -->
            <div class="summary-item">
              <strong id="sumAnnualPayment">$27,473.39</strong>
              <label>Annual Payment Amount</label>
            </div>

            <!-- 12. Total of 360 Payments -->
            <div class="summary-item">
              <strong id="sumTotalPayments">$824,201.62</strong>
              <label>Total of 360 Payments</label>
            </div>

          </div>

          <!-- Legal Disclaimer & Conditions Apply Notice -->
          <div class="legal-disclaimer-box">
            <strong>*Conditions Apply & Legal Disclaimer:</strong> All mortgage repayment calculations, interest projections, taxes, insurance estimates, and amortization schedules displayed on this website are estimates generated for informational and illustrative purposes only. They do not constitute a formal loan commitment, binding rate quote, financial advice, or pre-approval guarantee. Actual repayment terms, interest rates, APR, PMI, and taxes are subject to individual credit qualification, property appraisal, lender underwriting, and formal loan application.
          </div>

          <!-- Consultation Banner -->
          <div class="consultation-box">
            <h4>Want Preferred Indiana Real Estate Rates?</h4>
            <p>Connect with Gurvinder Singh to explore top lender pre-approval options in Central Indiana.</p>
            <div class="consultation-btn-group">
              <a href="tel:317-832-6775" class="btn btn-primary">📞 Call 317-832-6775</a>
              <a href="{{ url('/contact') }}" class="btn btn-outline-dark" style="border:1.5px solid var(--pine); color:var(--pine);">Get Consultation</a>
            </div>
          </div>

        </div>

      </div>

      <!-- ============ AMORTIZATION TABLE SECTION ============ -->
      <div class="calc-form-card amort-schedule-card">
        <div class="amort-header-flex">
          <div>
            <h3 class="amort-section-title">Amortization Schedule</h3>
            <p class="amort-section-sub">Track your principal payoff, interest accumulation, and loan balance over time.</p>
          </div>
          <div class="amort-controls-row">
            <div class="toggle-group">
              <button type="button" class="toggle-btn active" id="viewToggleAnnual">Annual View</button>
              <button type="button" class="toggle-btn" id="viewToggleMonthly">Monthly View</button>
            </div>
            <button type="button" class="btn btn-primary btn-export" id="exportCsvBtn">📥 Export CSV</button>
          </div>
        </div>

        <div class="mobile-table-hint">
          <i class="fa-solid fa-arrows-left-right"></i> Scroll table sideways to view all columns
        </div>

        <div class="table-container">
          <table class="amort-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Principal Paid</th>
                <th>Interest Paid</th>
                <th>Total Interest</th>
                <th>Remaining Balance</th>
              </tr>
            </thead>
            <tbody id="scheduleTableBody">
              <!-- Table rows populated dynamically by JS -->
            </tbody>
          </table>
        </div>
      </div>
    </div> <!-- END #mortgageCalculatorView -->

    <!-- WRAPPER FOR DEBT-TO-INCOME (DTI) CALCULATOR SECTION -->
    <div id="dtiCalculatorView" style="display: none;">
      
      <div class="dti-section-card">
        
        <div class="dti-header-banner">
          <h2 class="dti-title">
            Debt-to-Income (DTI) Ratio Calculator
          </h2>
          <p class="dti-subtitle">
            Calculate your Front-End (Housing) and Back-End (Total Debt) DTI ratios using standards from the 
            <strong>Consumer Financial Protection Bureau (CFPB)</strong> and <strong>Fannie Mae (Desktop Underwriter®)</strong>.
          </p>
        </div>

        <div class="dti-grid">
          
          <!-- LEFT COLUMN: INPUT FORM -->
          <div class="calc-form-card" style="margin: 0;">
            
            <!-- Category 1: Gross Income -->
            <div class="dti-category-title">
              <i class="fa-solid fa-wallet" style="color: #C9A84C;"></i> 1. Gross Income
            </div>

            <div class="calc-row">
              <label for="dtiIncomeMode">Income Type:</label>
              <select id="dtiIncomeMode" class="calc-input-box" style="cursor:pointer;">
                <option value="monthly" selected>Monthly</option>
                <option value="annual">Annual</option>
              </select>
            </div>

            <div class="calc-row">
              <label for="dtiGrossIncome" id="lblDtiGrossIncome">Gross Salary / Income ($):</label>
              <input type="number" id="dtiGrossIncome" class="calc-input-box" value="7500" step="100" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiExtraIncome">Other Monthly Income ($):<span class="dti-label-sub">(Bonuses, rental, etc.)</span></label>
              <input type="number" id="dtiExtraIncome" class="calc-input-box" value="500" step="50" inputmode="decimal">
            </div>


            <!-- Category 2: Housing Debt -->
            <div class="dti-category-title">
              <i class="fa-solid fa-house" style="color: #C9A84C;"></i> 2. Housing Debt
            </div>

            <div class="calc-row">
              <label for="dtiMortgagePI">Mortgage Principal & Interest ($):</label>
              <input type="number" id="dtiMortgagePI" class="calc-input-box" value="1800" step="50" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiPropTaxIns">Property Taxes & Ins. ($/mo):</label>
              <input type="number" id="dtiPropTaxIns" class="calc-input-box" value="350" step="25" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiHoaFee">HOA / Condo Fees ($/mo):</label>
              <input type="number" id="dtiHoaFee" class="calc-input-box" value="0" step="25" inputmode="decimal">
            </div>


            <!-- Category 3: Non-Housing Monthly Debts -->
            <div class="dti-category-title">
              <i class="fa-solid fa-credit-card" style="color: #C9A84C;"></i> 3. Recurring Monthly Debts
            </div>

            <div class="calc-row">
              <label for="dtiCreditCards">Credit Card Minimums ($):</label>
              <input type="number" id="dtiCreditCards" class="calc-input-box" value="150" step="25" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiAutoLoans">Auto Loans / Leases ($):</label>
              <input type="number" id="dtiAutoLoans" class="calc-input-box" value="350" step="25" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiStudentLoans">Student Loans ($):</label>
              <input type="number" id="dtiStudentLoans" class="calc-input-box" value="200" step="25" inputmode="decimal">
            </div>

            <div class="calc-row">
              <label for="dtiOtherLoans">Other Loans / Alimony ($):</label>
              <input type="number" id="dtiOtherLoans" class="calc-input-box" value="0" step="25" inputmode="decimal">
            </div>

            <button type="button" id="dtiCalcBtn" class="btn-calculate" style="margin-top: 24px;">Recalculate DTI</button>

          </div>

          <!-- RIGHT COLUMN: DTI RESULTS & FINANCIAL ASSESSMENT -->
          <div class="dti-results-col">
            
            <!-- Metrics Row (Front-End & Back-End Cards) -->
            <div class="dti-metrics-row">
              
              <!-- Front-End DTI Card -->
              <div class="dti-metric-badge">
                <span class="dti-badge-label">
                  Front-End DTI (Housing)
                </span>
                <div class="dti-metric-value" id="dtiFrontEndValue" style="color: #0B3C5D;">26.88%</div>
                <div class="dti-badge-status" id="dtiFrontEndStatus">
                  Ideal Guideline: <strong>&le; 28%</strong>
                </div>
              </div>

              <!-- Back-End DTI Card -->
              <div class="dti-metric-badge">
                <span class="dti-badge-label">
                  Back-End DTI (Total Debt)
                </span>
                <div class="dti-metric-value" id="dtiBackEndValue" style="color: #C9A84C;">35.63%</div>
                <div class="dti-badge-status" id="dtiBackEndStatus">
                  Ideal Guideline: <strong>&le; 36%</strong>
                </div>
              </div>

            </div>

            <!-- DTI VISUAL RISK GAUGE METER -->
            <div class="dti-gauge-wrap">
              <div class="dti-gauge-header">
                <h4 class="dti-gauge-title">
                  Borrower Financial Risk Assessment
                </h4>
                <span id="dtiRiskBadge" class="dti-risk-badge">
                  LOW RISK (EXCELLENT)
                </span>
              </div>

              <!-- Gauge Visual Bar -->
              <div class="dti-bar-bg">
                <div class="dti-bar-pointer" id="dtiPointer" style="left: 35.63%;"></div>
              </div>

              <!-- Scale Markers -->
              <div class="dti-scale-markers">
                <span>0%</span>
                <span class="marker-full">28% (Housing)</span>
                <span class="marker-mobile">28%</span>
                <span class="marker-full">36% (Ideal)</span>
                <span class="marker-mobile">36%</span>
                <span class="marker-full">43% (QM Limit)</span>
                <span class="marker-mobile">43%</span>
                <span class="marker-full">50% (Fannie AU)</span>
                <span class="marker-mobile">50%</span>
                <span>100%</span>
              </div>

              <!-- Regulatory & Underwriting Assessment Text -->
              <div id="dtiAssessmentBox" class="dti-assessment-box">
                <strong>CFPB & Fannie Mae Guidance:</strong> Your Back-End DTI of <strong>35.63%</strong> is in the ideal range (&le;36%). You meet standard conventional mortgage underwriting requirements and are positioned for prime interest rates.
              </div>
            </div>


            <!-- VISUAL INCOME ALLOCATION BREAKDOWN BAR -->
            <div class="dti-allocation-wrap">
              <h4 class="dti-sub-card-title">
                Monthly Income Allocation Breakdown
              </h4>
              <p class="dti-allocation-subtitle" id="dtiAllocationTitle">
                Visualizing how every dollar of your gross monthly income (<strong id="dtiTotalIncomeLabel">$8,000.00</strong>) is distributed:
              </p>

              <!-- Stacked Progress Bar -->
              <div class="dti-income-stack">
                <div class="dti-stack-part bg-housing" id="stackHousing" style="width: 26.88%;" title="Housing Debt"></div>
                <div class="dti-stack-part bg-debts" id="stackDebts" style="width: 8.75%;" title="Other Debts"></div>
                <div class="dti-stack-part bg-remaining" id="stackRemaining" style="width: 64.37%;" title="Disposable / Taxes / Savings"></div>
              </div>

              <!-- Legend -->
              <div class="dti-stack-legend">
                <div class="legend-item">
                  <span class="legend-box" style="background: #0B3C5D;"></span>
                  <span>Housing Debt: <strong id="lblStackHousing">$2,150 (26.9%)</strong></span>
                </div>
                <div class="legend-item">
                  <span class="legend-box" style="background: #C9A84C;"></span>
                  <span>Other Debts: <strong id="lblStackDebts">$700 (8.8%)</strong></span>
                </div>
                <div class="legend-item" id="legendRemainingWrap">
                  <span class="legend-box" style="background: #2E7D32;" id="dotRemaining"></span>
                  <span id="txtRemainingTitle">Disposable: <strong id="lblStackRemaining">$5,150 (64.4%)</strong></span>
                </div>
              </div>

              <!-- Cash Flow Warning / Summary Banner -->
              <div id="dtiNetCashBox" class="dti-net-cash-box"></div>
            </div>


            <!-- MAXIMUM HOUSING BUDGET ADVISOR -->
            <div class="dti-budget-wrap">
              <h4 class="dti-sub-card-title">
                💡 Recommended Housing Budget Limits
              </h4>
              <div class="dti-budget-grid">
                <div class="dti-budget-card">
                  <span class="dti-budget-label">
                    Max Total Housing (28% Front-End)
                  </span>
                  <strong class="dti-budget-amount" id="dtiMaxHousingFront" style="color: #0B3C5D;">$2,240.00 / mo</strong>
                  <div class="dti-budget-sub" id="dtiMaxHousingFrontSub">
                    Max Mortgage P&I: <strong>$1,890.00 / mo</strong> (after taxes & ins)
                  </div>
                </div>
                <div class="dti-budget-card">
                  <span class="dti-budget-label">
                    Max Total Housing (36% Back-End Limit)
                  </span>
                  <strong class="dti-budget-amount" id="dtiMaxHousingBack" style="color: #C9A84C;">$2,180.00 / mo</strong>
                  <div class="dti-budget-sub" id="dtiMaxHousingBackSub">
                    Max Mortgage P&I: <strong>$1,830.00 / mo</strong> (after taxes & ins)
                  </div>
                </div>
              </div>
            </div>

            <!-- Consultation Banner -->
            <div class="consultation-box" style="margin-top: 20px;">
              <h4>Need Help Optimizing Your DTI for a Mortgage?</h4>
              <p>Gurvinder Singh works with trusted mortgage partners across Indiana to help buyers structure loans for approval.</p>
              <div class="consultation-btn-group">
                <a href="tel:317-832-6775" class="btn btn-primary">📞 Call 317-832-6775</a>
                <a href="{{ url('/contact') }}" class="btn btn-outline-dark" style="border:1.5px solid var(--pine); color:var(--pine);">Get Guidance</a>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div> <!-- END #dtiCalculatorView -->

  </div> <!-- END .calc-container -->
</section> <!-- END CALCULATOR SECTION -->

<!-- ============ FAQ SECTION ============ -->
<section class="calc-faq-section">
  <div class="calc-faq-inner">
    <div class="calc-faq-header">
      <span class="calc-faq-eyebrow">Frequently Asked Questions</span>
      <h2 class="calc-faq-title">Frequently Asked Questions – Mortgage Calculator Indiana</h2>
    </div>
    <div class="calc-faq-list">
      <div class="calc-faq-item open">
        <div class="calc-faq-q">
          <span>1. What is the Mortgage Calculator Indiana?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">This calculator helps you estimate your monthly mortgage payments based on your property value, deposit, interest rate and loan period.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>2. How do I calculate my monthly payments using a Mortgage Calculator in Indiana?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">Enter your property value, deposit amount, interest rate and loan period to get an estimated monthly payment.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>3. Are property taxes and insurance included in the Indiana Mortgage Calculator?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">Yes. Enter estimated property taxes, home insurance and other applicable fees to include them in your calculation.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>4. What is a DTI Calculator?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">DTI stands for Debt-to-Income Ratio. It helps you understand how much of your monthly income goes towards paying debts.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>5. What is PMI in a mortgage?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">PMI stands for Private Mortgage Insurance. Depending on your deposit and loan criteria, this may apply to your mortgage.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>6. Can I see my repayment schedule using the Mortgage Calculator Indiana?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">Yes. The calculator provides an amortization table showing the principal paid, interest paid and remaining loan balance.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>7. Can I calculate my mortgage if I am refinancing?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">Yes. Select the 'Refi' option to estimate your mortgage payments when refinancing your home.</p>
      </div>

      <div class="calc-faq-item">
        <div class="calc-faq-q">
          <span>8. Is the Mortgage Calculator Indiana information accurate?</span>
          <span class="calc-faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="calc-faq-a">The calculator provides estimates for reference only. Actual payments depend on the lender's offer, interest rate, taxes, insurance and loan approval.</p>
      </div>
    </div>
  </div>
</section>

<!-- FAQ Schema (JSON-LD) for Search Console / Rich Snippets -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Mortgage Calculator Indiana?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "This calculator helps you estimate your monthly mortgage payments based on your property value, deposit, interest rate and loan period."
      }
    },
    {
      "@type": "Question",
      "name": "How do I calculate my monthly payments using a Mortgage Calculator in Indiana?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enter your property value, deposit amount, interest rate and loan period to get an estimated monthly payment."
      }
    },
    {
      "@type": "Question",
      "name": "Are property taxes and insurance included in the Indiana Mortgage Calculator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Enter estimated property taxes, home insurance and other applicable fees to include them in your calculation."
      }
    },
    {
      "@type": "Question",
      "name": "What is a DTI Calculator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DTI stands for Debt-to-Income Ratio. It helps you understand how much of your monthly income goes towards paying debts."
      }
    },
    {
      "@type": "Question",
      "name": "What is PMI in a mortgage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PMI stands for Private Mortgage Insurance. Depending on your deposit and loan criteria, this may apply to your mortgage."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see my repayment schedule using the Mortgage Calculator Indiana?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The calculator provides an amortization table showing the principal paid, interest paid and remaining loan balance."
      }
    },
    {
      "@type": "Question",
      "name": "Can I calculate my mortgage if I am refinancing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Select the 'Refi' option to estimate your mortgage payments when refinancing your home."
      }
    },
    {
      "@type": "Question",
      "name": "Is the Mortgage Calculator Indiana information accurate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The calculator provides estimates for reference only. Actual payments depend on the lender's offer, interest rate, taxes, insurance and loan approval."
      }
    }
  ]
}
</script>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Questions about financing your<br>Indiana dream home?</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call Gurvinder</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Schedule a Consultation</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')
<script src="{{ asset('assets/js/mortgage-calculator.js') }}"></script>
<script>
  document.querySelectorAll('.calc-faq-q').forEach(function(q) {
    q.addEventListener('click', function() {
      var item = this.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.calc-faq-item').forEach(function(i) {
        i.classList.remove('open');
      });
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
</script>
</body>
</html>
