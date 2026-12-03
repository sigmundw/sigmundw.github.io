---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
profile_page: true
profile_story: true
redirect_from: 
  - /research
---

<nav class="research-chapters" aria-label="Research chapters">
  <a href="#overview">Overview</a><a href="#motivation">Motivation</a><a href="#question">The question</a><a href="#data">The data</a><a href="#attribution">Attribution</a><a href="#context">Earlier work</a>
</nav>

<section class="research-opening" id="overview">
  <h1>Where does<br>Alaska’s water go?</h1>
  <p class="story-lead">A changing climate. A changing water balance.<br>I study how much precipitation becomes runoff, and why that fraction changes.</p>
  <figure class="water-landscape">
    <img src="{{ '/images/water-cycle-warmer-climate.jpg' | relative_url }}" width="2400" height="1010" alt="Hand-drawn cross-section of a high-latitude basin in a warmer climate. Precipitation falls mostly as rain, with snow near the peaks. Snowmelt runs down the slope, a deep active layer carries subsurface flow above thawing permafrost, evapotranspiration rises, and runoff to the ocean is marked with a question mark." fetchpriority="high">
    <figcaption>The water cycle of a high-latitude basin in a warmer climate.</figcaption>
  </figure>
</section>

<section class="motivation-story story-chapter" id="motivation">
  <header class="chapter-head">
    <p class="story-eyebrow">01 / Motivation</p>
    <h2>A warmer, wetter Alaska.</h2>
  </header>

  <div class="observed-block">
    <h3>Alaska is warming faster than the global average.</h3>
    <figure class="observed-figure observed-figure--warming">
      <img src="{{ '/images/research/warming-trend.png' | relative_url }}" width="1600" height="954" loading="lazy" alt="Alaska and global annual temperature anomalies relative to 1991–2020, 1979–2025, with linear trends: Alaska +0.33 and global +0.20 °C per decade">
      <img src="{{ '/images/research/warming-map.png' | relative_url }}" width="897" height="1000" loading="lazy" alt="Map of Alaska showing the local warming trend divided by the global-mean trend, 1979–2025: about 4 times on the Arctic coast (Utqiaġvik 4.3), 2.3 times at Nome and Anchorage, 1.4 times at Fairbanks">
      <figcaption><strong>a</strong>, NOAA NCEI annual temperature anomaly, 1979–2025 (Alaska: nClimDiv; globe: NOAAGlobalTemp). <strong>b</strong>, ERA5 2 m temperature trend ÷ global-mean trend, 1979–2025.</figcaption>
    </figure>
  </div>

  <div class="observed-block">
    <h3>Both precipitation and runoff have been increasing.</h3>
    <figure class="observed-figure observed-figure--trends">
      <div>
        <img src="{{ '/images/research/observed-precipitation.png' | relative_url }}" width="1800" height="533" loading="lazy" alt="Alaska statewide annual precipitation anomaly relative to 1991–2020, 1957–2025, with an OLS trend of +1.7% per decade">
        <img src="{{ '/images/research/observed-runoff.png' | relative_url }}" width="1800" height="533" loading="lazy" alt="Median annual runoff anomaly of seven gauged rivers relative to 1991–2020, 1963–2025, with an OLS trend of +2.4% per decade">
      </div>
      <img src="{{ '/images/research/gauge-map.png' | relative_url }}" width="858" height="900" loading="lazy" alt="Map of Alaska with the seven USGS gauges on the Yukon (Pilot Station and Eagle), Tanana, Kuskokwim, Susitna, Kobuk and Kuparuk rivers">
      <figcaption>Anomalies vs 1991–2020, with OLS trends. <strong>a</strong>, NOAA NCEI statewide. <strong>b</strong>, median of the gauges in&nbsp;<strong>c</strong>.</figcaption>
    </figure>
  </div>

  <p class="motivation-bridge">Does runoff rise because precipitation rises, or because a larger share of precipitation goes to runoff?</p>
</section>

<section class="ratio-story story-chapter" id="question">
  <header class="chapter-head">
    <p class="story-eyebrow">02 / The question</p>
    <h2>R/P: the share of precipitation<br>that goes to runoff.</h2>
    <p>Climate change is altering runoff dynamics across Alaska, yet prior studies largely attributed runoff changes to individual drivers such as precipitation or temperature, leaving unresolved how these drivers jointly govern the efficiency of precipitation-to-runoff conversion.</p>
  </header>
  <figure class="ratio-definition" role="math" aria-label="R over P equals 1 minus the sum of ET and delta S, over P">
    <p class="ratio-definition__eq"><span class="frac"><i>R</i><i>P</i></span><b>=</b><span>1</span><b>−</b><span class="frac"><i>ET + ΔS</i><i>P</i></span></p>
    <figcaption>The runoff-to-precipitation ratio</figcaption>
  </figure>
  <ol class="ratio-questions">
    <li><span aria-hidden="true">1</span><p>How does R/P vary across Alaska?</p></li>
    <li><span aria-hidden="true">2</span><p>How is R/P projected to change by mid-century?</p></li>
    <li><span aria-hidden="true">3</span><p>Which drivers control R/P change across regions?</p></li>
  </ol>
</section>

<section class="data-story story-chapter" id="data">
  <div class="data-story__lead">
    <header class="chapter-head">
      <p class="story-eyebrow">03 / The data</p>
      <h2>High-resolution dataset.</h2>
      <p>A six-member ensemble of 4-km Regional Arctic System Model (RASM) simulations, comprising two pseudo-global-warming and four dynamically downscaled scenarios, analyzed across 13 Alaskan climate regions.</p>
    </header>
    <img class="data-story__map" src="{{ '/images/alaska-outline.svg' | relative_url }}" alt="Map of Alaska, the study region" width="520" height="440" loading="lazy">
  </div>
  <dl class="data-facts">
    <div><dt>4<small> km</small></dt><dd>Spatial resolution of the RASM dataset</dd></div>
    <div><dt>13</dt><dd>Alaskan climate regions</dd></div>
    <div><dt>6</dt><dd>Ensemble members</dd></div>
  </dl>
  <div class="scenario-table-wrap">
    <table class="scenario-table">
      <caption>Reference period WY 1991–2021 · Mid-century WY 2035–2065</caption>
      <thead><tr><th scope="col">Ensemble ID</th><th scope="col">Reference data</th><th scope="col">Future boundary conditions</th></tr></thead>
      <tbody>
        <tr class="scenario-table__group"><th colspan="3" scope="colgroup">PGW <span>pseudo-global warming</span></th></tr>
        <tr><th scope="row">PGWm</th><td>ERA5 historical</td><td>ERA5 + ensemble-mean change of 25th–75th percentiles of SSP2-4.5 models</td></tr>
        <tr><th scope="row">PGWh</th><td>ERA5 historical</td><td>ERA5 + ensemble-mean change of 75th–100th percentiles of SSP2-4.5 models</td></tr>
        <tr class="scenario-table__group"><th colspan="3" scope="colgroup">DDD <span>direct dynamical downscaling of four CESM2 Large Ensemble (C2LE) members</span></th></tr>
        <tr><th scope="row">C2LE2, C2LE4, C2LE7, C2LE9</th><td>C2LE reference</td><td>C2LE, SSP3-7.0</td></tr>
      </tbody>
    </table>
  </div>
  <details class="story-details" id="rasm-framework">
    <summary>Inside the RASM framework</summary>
    <div>
      <p>RASM couples an atmosphere model and the <strong>CTSM land model</strong> at 4 km. Sea-surface temperature and sea ice are prescribed from ERA5; streamflow is routed offline with mizuRoute. Details are in <a href="https://doi.org/10.1029/2024jd041185">Cheng et al. (2025)</a> and <a href="https://doi.org/10.1175/bams-d-24-0131.1">Newman et al. (2026)</a>.</p>
      <figure class="rasm-framework-figure">
        <a href="{{ '/images/rasm-framework.svg' | relative_url }}" aria-label="Open full-size RASM framework diagram"><img src="{{ '/images/rasm-framework.svg' | relative_url }}" alt="RASM framework: the atmosphere and CTSM land models exchange fluxes through a coupler. Prescribed ERA5 sea-surface temperature and sea ice feed the coupler. CTSM supplies offline mizuRoute streamflow routing." width="900" height="760" loading="lazy"></a>
      </figure>
    </div>
  </details>
</section>

<section class="attribution-story story-chapter" id="attribution">
  <header class="chapter-head">
    <p class="story-eyebrow">04 / Climate impact assessment</p>
    <h2>From the water balance<br><span>to the causes of change.</span></h2>
    <p>We integrated the water balance equation, Budyko theory, and the Priestley-Taylor equation into a water-energy balance framework that decomposes changes in R/P into contributions from precipitation, potential evapotranspiration (PET), terrestrial water storage, and basin characteristics.</p>
  </header>
  <div class="driver-spectrum">
    <div><span aria-hidden="true">P</span><h3>Precipitation</h3><p>Water supply.</p></div>
    <div><span aria-hidden="true">PET</span><h3>Potential evapotranspiration</h3><p>Evaporative demand.</p></div>
    <div><span aria-hidden="true">ΔS</span><h3>Terrestrial water storage</h3><p>Storage change.</p></div>
    <div><span aria-hidden="true">n</span><h3>Basin characteristics</h3><p>The Budyko parameter.</p></div>
  </div>
  <a class="preprint-note" href="https://doi.org/10.22541/essoar.15013151/v1">
    <span class="preprint-note__tag">Read the preprint <span aria-hidden="true">↗</span></span>
    <span class="preprint-note__title">A Water-Energy Balance Attribution Framework for Runoff-to-Precipitation Ratio Changes across Alaska under Climate Change</span>
    <span class="preprint-note__meta"><strong>Wang, J.</strong>, Newman, A., Musselman, K., Blaskey, D., &amp; Cheng, Y. (2026). <em>ESS Open Archive</em>. https://doi.org/10.22541/essoar.15013151/v1</span>
  </a>
</section>

<section class="prior-work story-chapter" id="context">
  <header class="chapter-head">
    <p class="story-eyebrow">05 / The foundation</p>
    <h2>Built on earlier work.</h2>
    <p>Earlier studies by my advisor and collaborators.</p>
  </header>
  <ul class="prior-work__list">
    <li><a href="https://doi.org/10.1029/2022wr032204"><span>2023</span><strong>Moving Land Models Toward More Actionable Science: A Novel Application of the Community Terrestrial Systems Model Across Alaska and the Yukon River Basin</strong><small>Cheng et al., <em>Water Resources Research</em></small></a></li>
    <li><a href="https://doi.org/10.1088/1748-9326/acb661"><span>2023</span><strong>Increasing Alaskan river discharge during the cold season is driven by recent warming</strong><small>Blaskey et al., <em>Environmental Research Letters</em></small></a></li>
    <li><a href="https://doi.org/10.1029/2023wr036217"><span>2024</span><strong>A High-Resolution, Daily Hindcast (1990–2021) of Alaskan River Discharge and Temperature From Coupled and Optimized Physical Models</strong><small>Blaskey et al., <em>Water Resources Research</em></small></a></li>
    <li><a href="https://doi.org/10.1029/2024jd041185"><span>2025</span><strong>Coupled High-Resolution Land-Atmosphere Modeling for Hydroclimate and Terrestrial Hydrology in Alaska and the Yukon River Basin (1990–2021)</strong><small>Cheng et al., <em>Journal of Geophysical Research: Atmospheres</em></small></a></li>
    <li><a href="https://doi.org/10.1175/jhm-d-24-0121.1"><span>2025</span><strong>Alaskan Hydrology in Transition: Changing Precipitation and Evapotranspiration Patterns Are Projected to Reshape Seasonal Streamflow and Water Temperature by Midcentury (2035–64)</strong><small>Blaskey et al., <em>Journal of Hydrometeorology</em></small></a></li>
    <li><a href="https://doi.org/10.1175/bams-d-24-0131.1"><span>2026</span><strong>Long-Term Regional Hydroclimate Modeling for Communities and Decision-Makers across Alaska and Northwestern Canada</strong><small>Newman et al., <em>Bulletin of the American Meteorological Society</em></small></a></li>
  </ul>
</section>

<footer class="research-next"><p>Continue exploring</p><a href="{{ '/publications/' | relative_url }}">Read the publications <span aria-hidden="true">→</span></a><a href="{{ '/cv/' | relative_url }}">View my CV <span aria-hidden="true">→</span></a></footer>
