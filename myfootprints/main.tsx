"use strict";
import "/src/index.css?t=1780035759028";
import { initApp } from "/src/app.ts";
import { shouldShowIntro, launchIntro, resetIntro } from "/src/intro.ts";
const root = document.getElementById("root");
root.innerHTML = `
<div id="app">

  <!-- HEADER -->
  <div id="header">
    <div id="header-title">
      <svg id="header-logo" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="#e0f2fe"/>
        <rect x="6"  y="6"  width="7" height="7" rx="2" fill="#00b4d8"/>
        <rect x="15" y="6"  width="7" height="7" rx="2" fill="#0096b7"/>
        <rect x="6"  y="15" width="7" height="7" rx="2" fill="#0096b7"/>
        <rect x="15" y="15" width="7" height="7" rx="2" fill="#00b4d8"/>
      </svg>
      <div>
        <h1>Footprint Dex</h1>
        <div id="header-subtitle">像素足迹图鉴</div>
      </div>
    </div>
    <div id="header-actions">
      <div id="gps-indicator">
        <div id="gps-dot"></div>
        <span id="gps-label">GPS OFF</span>
      </div>
      <button class="pixel-btn" id="locate-btn">📍 GPS</button>
      <button class="pixel-btn accent" id="export-btn">⬇ Export</button>
      <button class="pixel-btn" id="import-btn">⬆ Import</button>
      <button id="replay-intro-btn" title="Replay welcome intro">🌍 Intro</button>
    </div>
  </div>

  <!-- MAIN CONTENT -->
  <div id="main-content">

    <!-- LEFT: DEX COLLECTION PANEL -->
    <div id="dex-panel">
      <div id="dex-panel-header">
        <div id="dex-panel-title">Badge Gallery</div>
        <div id="dex-stats">
          <div class="dex-stat">Collected: <span id="dex-count">0</span></div>
          <div class="dex-stat" style="color:var(--text-muted)">/ <span id="dex-total">30</span></div>
        </div>

        <!-- JOURNEY STATS -->
        <div id="journey-stats">
          <div class="jstat-row">
            <span class="jstat-label">DIST</span>
            <span class="jstat-value" id="stat-distance">-- km</span>
          </div>
          <div class="jstat-row">
            <span class="jstat-label">TOP</span>
            <span class="jstat-value" id="stat-top-country">---</span>
          </div>
          <div class="jstat-row jstat-coverage-row">
            <span class="jstat-label">COV</span>
            <div class="jstat-bar-wrap">
              <div id="stat-pixels"></div>
            </div>
            <span class="jstat-pct" id="stat-pct">0%</span>
          </div>
        </div>

        <input type="text" id="dex-search" placeholder="Search cities..." maxlength="40" />
      </div>
      <div id="dex-grid-container">
        <div id="dex-grid"></div>
      </div>
    </div>

    <!-- RIGHT: MAP PANEL -->
    <div id="map-panel">
      <div id="map-toolbar">
        <div id="map-toolbar-left">
          <div id="map-status">● Ready — double-click map to check in</div>
        </div>
        <div id="map-coords">LAT -- | LNG --</div>
      </div>
      <div id="map-container">
        <div id="map"></div>
        <button class="pixel-btn" id="satellite-toggle" style="display:none;position:absolute;top:12px;right:48px;z-index:1000">🛰 Satellite</button>
        <div id="map-hint">
          Double-click anywhere to drop a pin &amp; check in &nbsp;·&nbsp;
          <span style="color:var(--text-muted)">Use GPS to jump to your location</span>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- CHECK-IN MODAL -->
<div class="modal-backdrop" id="checkin-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.45);backdrop-filter:blur(4px);z-index:9000;align-items:center;justify-content:center;">
  <div style="background:#ffffff;border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 20px 60px -10px rgba(0,0,0,0.2);padding:28px;width:400px;max-width:95vw;max-height:90vh;overflow-y:auto;font-family:var(--font)">
    <div style="font-size:18px;font-weight:800;color:#1e293b;margin-bottom:6px;letter-spacing:-0.4px">📍 New Check-In</div>
    <div style="font-size:12px;color:#64748b;margin-bottom:20px">Mark this location in your Footprint Dex</div>
    <form id="checkin-form">
      <input type="hidden" id="ci-lat" />
      <input type="hidden" id="ci-lng" />

      <div style="margin-bottom:14px">
        <label style="display:block;font-size:11px;font-weight:700;color:#334155;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.6px">City Name *</label>
        <input type="text" id="ci-city" placeholder="e.g. Tokyo" maxlength="60" required
          style="width:100%;font-family:var(--font);font-size:14px;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;color:#1e293b;outline:none;transition:border-color 0.15s,box-shadow 0.15s"
          onfocus="this.style.borderColor='#00b4d8';this.style.boxShadow='0 0 0 3px #e0f2fe'"
          onblur="this.style.borderColor='#e2e8f0';this.style.boxShadow='none'" />
      </div>

      <div style="margin-bottom:14px">
        <label style="display:block;font-size:11px;font-weight:700;color:#334155;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.6px">Country</label>
        <input type="text" id="ci-country" placeholder="e.g. Japan" maxlength="40"
          style="width:100%;font-family:var(--font);font-size:14px;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;color:#1e293b;outline:none;transition:border-color 0.15s,box-shadow 0.15s"
          onfocus="this.style.borderColor='#00b4d8';this.style.boxShadow='0 0 0 3px #e0f2fe'"
          onblur="this.style.borderColor='#e2e8f0';this.style.boxShadow='none'" />
      </div>

      <div style="margin-bottom:14px">
        <label style="display:block;font-size:11px;font-weight:700;color:#334155;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.6px">Story / Note</label>
        <textarea id="ci-note" placeholder="Write your memory here..." maxlength="400" rows="3"
          style="width:100%;font-family:var(--font);font-size:13px;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;color:#1e293b;outline:none;resize:vertical;line-height:1.7;transition:border-color 0.15s,box-shadow 0.15s"
          onfocus="this.style.borderColor='#00b4d8';this.style.boxShadow='0 0 0 3px #e0f2fe'"
          onblur="this.style.borderColor='#e2e8f0';this.style.boxShadow='none'"></textarea>
      </div>

      <div style="margin-bottom:20px">
        <label style="display:block;font-size:11px;font-weight:700;color:#334155;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.6px">Photo (auto-compressed to ≤400px)</label>
        <input type="file" id="ci-photo" accept="image/*"
          style="font-family:var(--font);font-size:13px;color:#334155;width:100%" />
        <img id="ci-photo-preview" alt="Preview"
          style="display:none;margin-top:10px;max-width:100%;max-height:140px;border-radius:10px;border:1px solid #e2e8f0;object-fit:cover" />
      </div>

      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button type="button" id="checkin-cancel" class="pixel-btn">Cancel</button>
        <button type="submit" class="pixel-btn accent">Save Check-In ✓</button>
      </div>
    </form>
  </div>
</div>

<!-- DETAIL MODAL -->
<div class="modal-backdrop" id="detail-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.45);backdrop-filter:blur(4px);z-index:9000;align-items:center;justify-content:center;">
  <div style="background:#ffffff;border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 20px 60px -10px rgba(0,0,0,0.2);padding:28px;width:400px;max-width:95vw;font-family:var(--font)">
    <div style="font-size:20px;font-weight:800;color:#1e293b;margin-bottom:3px;letter-spacing:-0.4px" id="modal-city">City Name</div>
    <div style="font-size:12px;color:#64748b;margin-bottom:16px;font-weight:500" id="modal-date">Date</div>
    <img id="modal-photo" alt="Memory photo"
      style="display:none;width:100%;max-height:180px;object-fit:cover;margin-bottom:14px;border-radius:12px;border:1px solid #e2e8f0" />
    <div style="font-size:14px;color:#334155;line-height:1.75;margin-bottom:12px;min-height:24px" id="modal-note"></div>
    <div style="font-size:11px;color:#94a3b8;margin-bottom:20px;font-family:var(--font-mono);font-weight:500" id="modal-coords"></div>
    <div style="display:flex;gap:10px">
      <button id="detail-delete" class="pixel-btn danger" style="flex:1;text-align:center">🗑 Delete</button>
      <button id="detail-close" class="pixel-btn" style="flex:2;text-align:center">Close</button>
    </div>
  </div>
</div>
`;
document.getElementById("replay-intro-btn").addEventListener("click", () => {
  resetIntro();
  launchIntro(() => {
  });
});
if (shouldShowIntro()) {
  launchIntro(() => initApp());
} else {
  initApp();
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUFBLE9BQU87QUFDUCxTQUFTQSxlQUFlO0FBQ3hCLFNBQVNDLGlCQUFpQkMsYUFBYUMsa0JBQWtCO0FBRXpELE1BQU1DLE9BQU9DLFNBQVNDLGVBQWUsTUFBTTtBQUUzQ0YsS0FBS0csWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUEySmpCRixTQUFTQyxlQUFlLGtCQUFrQixFQUFHRSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNFTCxhQUFXO0FBQ1hELGNBQVksTUFBTTtBQUFBLEVBQUUsQ0FBMkM7QUFDakUsQ0FBQztBQUdELElBQUlELGdCQUFnQixHQUFHO0FBQ3JCQyxjQUFZLE1BQU1GLFFBQVEsQ0FBQztBQUM3QixPQUFPO0FBQ0xBLFVBQVE7QUFDViIsIm5hbWVzIjpbImluaXRBcHAiLCJzaG91bGRTaG93SW50cm8iLCJsYXVuY2hJbnRybyIsInJlc2V0SW50cm8iLCJyb290IiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsImlubmVySFRNTCIsImFkZEV2ZW50TGlzdGVuZXIiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsibWFpbi50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwiLi9pbmRleC5jc3NcIjtcbmltcG9ydCB7IGluaXRBcHAgfSBmcm9tIFwiLi9hcHBcIjtcbmltcG9ydCB7IHNob3VsZFNob3dJbnRybywgbGF1bmNoSW50cm8sIHJlc2V0SW50cm8gfSBmcm9tIFwiLi9pbnRyb1wiO1xuXG5jb25zdCByb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJyb290XCIpITtcblxucm9vdC5pbm5lckhUTUwgPSBgXG48ZGl2IGlkPVwiYXBwXCI+XG5cbiAgPCEtLSBIRUFERVIgLS0+XG4gIDxkaXYgaWQ9XCJoZWFkZXJcIj5cbiAgICA8ZGl2IGlkPVwiaGVhZGVyLXRpdGxlXCI+XG4gICAgICA8c3ZnIGlkPVwiaGVhZGVyLWxvZ29cIiB2aWV3Qm94PVwiMCAwIDMyIDMyXCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI+XG4gICAgICAgIDxyZWN0IHdpZHRoPVwiMzJcIiBoZWlnaHQ9XCIzMlwiIHJ4PVwiOFwiIGZpbGw9XCIjZTBmMmZlXCIvPlxuICAgICAgICA8cmVjdCB4PVwiNlwiICB5PVwiNlwiICB3aWR0aD1cIjdcIiBoZWlnaHQ9XCI3XCIgcng9XCIyXCIgZmlsbD1cIiMwMGI0ZDhcIi8+XG4gICAgICAgIDxyZWN0IHg9XCIxNVwiIHk9XCI2XCIgIHdpZHRoPVwiN1wiIGhlaWdodD1cIjdcIiByeD1cIjJcIiBmaWxsPVwiIzAwOTZiN1wiLz5cbiAgICAgICAgPHJlY3QgeD1cIjZcIiAgeT1cIjE1XCIgd2lkdGg9XCI3XCIgaGVpZ2h0PVwiN1wiIHJ4PVwiMlwiIGZpbGw9XCIjMDA5NmI3XCIvPlxuICAgICAgICA8cmVjdCB4PVwiMTVcIiB5PVwiMTVcIiB3aWR0aD1cIjdcIiBoZWlnaHQ9XCI3XCIgcng9XCIyXCIgZmlsbD1cIiMwMGI0ZDhcIi8+XG4gICAgICA8L3N2Zz5cbiAgICAgIDxkaXY+XG4gICAgICAgIDxoMT5Gb290cHJpbnQgRGV4PC9oMT5cbiAgICAgICAgPGRpdiBpZD1cImhlYWRlci1zdWJ0aXRsZVwiPuWDj+e0oOi2s+i/ueWbvumJtDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICAgPGRpdiBpZD1cImhlYWRlci1hY3Rpb25zXCI+XG4gICAgICA8ZGl2IGlkPVwiZ3BzLWluZGljYXRvclwiPlxuICAgICAgICA8ZGl2IGlkPVwiZ3BzLWRvdFwiPjwvZGl2PlxuICAgICAgICA8c3BhbiBpZD1cImdwcy1sYWJlbFwiPkdQUyBPRkY8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxidXR0b24gY2xhc3M9XCJwaXhlbC1idG5cIiBpZD1cImxvY2F0ZS1idG5cIj7wn5ONIEdQUzwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiBjbGFzcz1cInBpeGVsLWJ0biBhY2NlbnRcIiBpZD1cImV4cG9ydC1idG5cIj7irIcgRXhwb3J0PC9idXR0b24+XG4gICAgICA8YnV0dG9uIGNsYXNzPVwicGl4ZWwtYnRuXCIgaWQ9XCJpbXBvcnQtYnRuXCI+4qyGIEltcG9ydDwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiBpZD1cInJlcGxheS1pbnRyby1idG5cIiB0aXRsZT1cIlJlcGxheSB3ZWxjb21lIGludHJvXCI+8J+MjSBJbnRybzwvYnV0dG9uPlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cblxuICA8IS0tIE1BSU4gQ09OVEVOVCAtLT5cbiAgPGRpdiBpZD1cIm1haW4tY29udGVudFwiPlxuXG4gICAgPCEtLSBMRUZUOiBERVggQ09MTEVDVElPTiBQQU5FTCAtLT5cbiAgICA8ZGl2IGlkPVwiZGV4LXBhbmVsXCI+XG4gICAgICA8ZGl2IGlkPVwiZGV4LXBhbmVsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2IGlkPVwiZGV4LXBhbmVsLXRpdGxlXCI+QmFkZ2UgR2FsbGVyeTwvZGl2PlxuICAgICAgICA8ZGl2IGlkPVwiZGV4LXN0YXRzXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRleC1zdGF0XCI+Q29sbGVjdGVkOiA8c3BhbiBpZD1cImRleC1jb3VudFwiPjA8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRleC1zdGF0XCIgc3R5bGU9XCJjb2xvcjp2YXIoLS10ZXh0LW11dGVkKVwiPi8gPHNwYW4gaWQ9XCJkZXgtdG90YWxcIj4zMDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPCEtLSBKT1VSTkVZIFNUQVRTIC0tPlxuICAgICAgICA8ZGl2IGlkPVwiam91cm5leS1zdGF0c1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJqc3RhdC1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwianN0YXQtbGFiZWxcIj5ESVNUPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJqc3RhdC12YWx1ZVwiIGlkPVwic3RhdC1kaXN0YW5jZVwiPi0tIGttPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJqc3RhdC1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwianN0YXQtbGFiZWxcIj5UT1A8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImpzdGF0LXZhbHVlXCIgaWQ9XCJzdGF0LXRvcC1jb3VudHJ5XCI+LS0tPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJqc3RhdC1yb3cganN0YXQtY292ZXJhZ2Utcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImpzdGF0LWxhYmVsXCI+Q09WPC9zcGFuPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImpzdGF0LWJhci13cmFwXCI+XG4gICAgICAgICAgICAgIDxkaXYgaWQ9XCJzdGF0LXBpeGVsc1wiPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImpzdGF0LXBjdFwiIGlkPVwic3RhdC1wY3RcIj4wJTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgaWQ9XCJkZXgtc2VhcmNoXCIgcGxhY2Vob2xkZXI9XCJTZWFyY2ggY2l0aWVzLi4uXCIgbWF4bGVuZ3RoPVwiNDBcIiAvPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGlkPVwiZGV4LWdyaWQtY29udGFpbmVyXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJkZXgtZ3JpZFwiPjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIFJJR0hUOiBNQVAgUEFORUwgLS0+XG4gICAgPGRpdiBpZD1cIm1hcC1wYW5lbFwiPlxuICAgICAgPGRpdiBpZD1cIm1hcC10b29sYmFyXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJtYXAtdG9vbGJhci1sZWZ0XCI+XG4gICAgICAgICAgPGRpdiBpZD1cIm1hcC1zdGF0dXNcIj7il48gUmVhZHkg4oCUIGRvdWJsZS1jbGljayBtYXAgdG8gY2hlY2sgaW48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgaWQ9XCJtYXAtY29vcmRzXCI+TEFUIC0tIHwgTE5HIC0tPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgaWQ9XCJtYXAtY29udGFpbmVyXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJtYXBcIj48L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInBpeGVsLWJ0blwiIGlkPVwic2F0ZWxsaXRlLXRvZ2dsZVwiIHN0eWxlPVwiZGlzcGxheTpub25lO3Bvc2l0aW9uOmFic29sdXRlO3RvcDoxMnB4O3JpZ2h0OjQ4cHg7ei1pbmRleDoxMDAwXCI+8J+bsCBTYXRlbGxpdGU8L2J1dHRvbj5cbiAgICAgICAgPGRpdiBpZD1cIm1hcC1oaW50XCI+XG4gICAgICAgICAgRG91YmxlLWNsaWNrIGFueXdoZXJlIHRvIGRyb3AgYSBwaW4gJmFtcDsgY2hlY2sgaW4gJm5ic3A7wrcmbmJzcDtcbiAgICAgICAgICA8c3BhbiBzdHlsZT1cImNvbG9yOnZhcigtLXRleHQtbXV0ZWQpXCI+VXNlIEdQUyB0byBqdW1wIHRvIHlvdXIgbG9jYXRpb248L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC9kaXY+XG5cbjwhLS0gQ0hFQ0stSU4gTU9EQUwgLS0+XG48ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIiBpZD1cImNoZWNraW4tbW9kYWxcIiBzdHlsZT1cImRpc3BsYXk6bm9uZTtwb3NpdGlvbjpmaXhlZDtpbnNldDowO2JhY2tncm91bmQ6cmdiYSgxNSwyMyw0MiwwLjQ1KTtiYWNrZHJvcC1maWx0ZXI6Ymx1cig0cHgpO3otaW5kZXg6OTAwMDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgPGRpdiBzdHlsZT1cImJhY2tncm91bmQ6I2ZmZmZmZjtib3JkZXItcmFkaXVzOjIwcHg7Ym9yZGVyOjFweCBzb2xpZCAjZTJlOGYwO2JveC1zaGFkb3c6MCAyMHB4IDYwcHggLTEwcHggcmdiYSgwLDAsMCwwLjIpO3BhZGRpbmc6MjhweDt3aWR0aDo0MDBweDttYXgtd2lkdGg6OTV2dzttYXgtaGVpZ2h0Ojkwdmg7b3ZlcmZsb3cteTphdXRvO2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQpXCI+XG4gICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjojMWUyOTNiO21hcmdpbi1ib3R0b206NnB4O2xldHRlci1zcGFjaW5nOi0wLjRweFwiPvCfk40gTmV3IENoZWNrLUluPC9kaXY+XG4gICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOiM2NDc0OGI7bWFyZ2luLWJvdHRvbToyMHB4XCI+TWFyayB0aGlzIGxvY2F0aW9uIGluIHlvdXIgRm9vdHByaW50IERleDwvZGl2PlxuICAgIDxmb3JtIGlkPVwiY2hlY2tpbi1mb3JtXCI+XG4gICAgICA8aW5wdXQgdHlwZT1cImhpZGRlblwiIGlkPVwiY2ktbGF0XCIgLz5cbiAgICAgIDxpbnB1dCB0eXBlPVwiaGlkZGVuXCIgaWQ9XCJjaS1sbmdcIiAvPlxuXG4gICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLWJvdHRvbToxNHB4XCI+XG4gICAgICAgIDxsYWJlbCBzdHlsZT1cImRpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjExcHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiMzMzQxNTU7bWFyZ2luLWJvdHRvbTo2cHg7dGV4dC10cmFuc2Zvcm06dXBwZXJjYXNlO2xldHRlci1zcGFjaW5nOjAuNnB4XCI+Q2l0eSBOYW1lICo8L2xhYmVsPlxuICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBpZD1cImNpLWNpdHlcIiBwbGFjZWhvbGRlcj1cImUuZy4gVG9reW9cIiBtYXhsZW5ndGg9XCI2MFwiIHJlcXVpcmVkXG4gICAgICAgICAgc3R5bGU9XCJ3aWR0aDoxMDAlO2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQpO2ZvbnQtc2l6ZToxNHB4O3BhZGRpbmc6MTBweCAxNHB4O2JhY2tncm91bmQ6I2Y4ZmFmYztib3JkZXI6MS41cHggc29saWQgI2UyZThmMDtib3JkZXItcmFkaXVzOjEwcHg7Y29sb3I6IzFlMjkzYjtvdXRsaW5lOm5vbmU7dHJhbnNpdGlvbjpib3JkZXItY29sb3IgMC4xNXMsYm94LXNoYWRvdyAwLjE1c1wiXG4gICAgICAgICAgb25mb2N1cz1cInRoaXMuc3R5bGUuYm9yZGVyQ29sb3I9JyMwMGI0ZDgnO3RoaXMuc3R5bGUuYm94U2hhZG93PScwIDAgMCAzcHggI2UwZjJmZSdcIlxuICAgICAgICAgIG9uYmx1cj1cInRoaXMuc3R5bGUuYm9yZGVyQ29sb3I9JyNlMmU4ZjAnO3RoaXMuc3R5bGUuYm94U2hhZG93PSdub25lJ1wiIC8+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MTRweFwiPlxuICAgICAgICA8bGFiZWwgc3R5bGU9XCJkaXNwbGF5OmJsb2NrO2ZvbnQtc2l6ZToxMXB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojMzM0MTU1O21hcmdpbi1ib3R0b206NnB4O3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtsZXR0ZXItc3BhY2luZzowLjZweFwiPkNvdW50cnk8L2xhYmVsPlxuICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBpZD1cImNpLWNvdW50cnlcIiBwbGFjZWhvbGRlcj1cImUuZy4gSmFwYW5cIiBtYXhsZW5ndGg9XCI0MFwiXG4gICAgICAgICAgc3R5bGU9XCJ3aWR0aDoxMDAlO2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQpO2ZvbnQtc2l6ZToxNHB4O3BhZGRpbmc6MTBweCAxNHB4O2JhY2tncm91bmQ6I2Y4ZmFmYztib3JkZXI6MS41cHggc29saWQgI2UyZThmMDtib3JkZXItcmFkaXVzOjEwcHg7Y29sb3I6IzFlMjkzYjtvdXRsaW5lOm5vbmU7dHJhbnNpdGlvbjpib3JkZXItY29sb3IgMC4xNXMsYm94LXNoYWRvdyAwLjE1c1wiXG4gICAgICAgICAgb25mb2N1cz1cInRoaXMuc3R5bGUuYm9yZGVyQ29sb3I9JyMwMGI0ZDgnO3RoaXMuc3R5bGUuYm94U2hhZG93PScwIDAgMCAzcHggI2UwZjJmZSdcIlxuICAgICAgICAgIG9uYmx1cj1cInRoaXMuc3R5bGUuYm9yZGVyQ29sb3I9JyNlMmU4ZjAnO3RoaXMuc3R5bGUuYm94U2hhZG93PSdub25lJ1wiIC8+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MTRweFwiPlxuICAgICAgICA8bGFiZWwgc3R5bGU9XCJkaXNwbGF5OmJsb2NrO2ZvbnQtc2l6ZToxMXB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojMzM0MTU1O21hcmdpbi1ib3R0b206NnB4O3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtsZXR0ZXItc3BhY2luZzowLjZweFwiPlN0b3J5IC8gTm90ZTwvbGFiZWw+XG4gICAgICAgIDx0ZXh0YXJlYSBpZD1cImNpLW5vdGVcIiBwbGFjZWhvbGRlcj1cIldyaXRlIHlvdXIgbWVtb3J5IGhlcmUuLi5cIiBtYXhsZW5ndGg9XCI0MDBcIiByb3dzPVwiM1wiXG4gICAgICAgICAgc3R5bGU9XCJ3aWR0aDoxMDAlO2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQpO2ZvbnQtc2l6ZToxM3B4O3BhZGRpbmc6MTBweCAxNHB4O2JhY2tncm91bmQ6I2Y4ZmFmYztib3JkZXI6MS41cHggc29saWQgI2UyZThmMDtib3JkZXItcmFkaXVzOjEwcHg7Y29sb3I6IzFlMjkzYjtvdXRsaW5lOm5vbmU7cmVzaXplOnZlcnRpY2FsO2xpbmUtaGVpZ2h0OjEuNzt0cmFuc2l0aW9uOmJvcmRlci1jb2xvciAwLjE1cyxib3gtc2hhZG93IDAuMTVzXCJcbiAgICAgICAgICBvbmZvY3VzPVwidGhpcy5zdHlsZS5ib3JkZXJDb2xvcj0nIzAwYjRkOCc7dGhpcy5zdHlsZS5ib3hTaGFkb3c9JzAgMCAwIDNweCAjZTBmMmZlJ1wiXG4gICAgICAgICAgb25ibHVyPVwidGhpcy5zdHlsZS5ib3JkZXJDb2xvcj0nI2UyZThmMCc7dGhpcy5zdHlsZS5ib3hTaGFkb3c9J25vbmUnXCI+PC90ZXh0YXJlYT5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLWJvdHRvbToyMHB4XCI+XG4gICAgICAgIDxsYWJlbCBzdHlsZT1cImRpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjExcHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiMzMzQxNTU7bWFyZ2luLWJvdHRvbTo2cHg7dGV4dC10cmFuc2Zvcm06dXBwZXJjYXNlO2xldHRlci1zcGFjaW5nOjAuNnB4XCI+UGhvdG8gKGF1dG8tY29tcHJlc3NlZCB0byDiiaQ0MDBweCk8L2xhYmVsPlxuICAgICAgICA8aW5wdXQgdHlwZT1cImZpbGVcIiBpZD1cImNpLXBob3RvXCIgYWNjZXB0PVwiaW1hZ2UvKlwiXG4gICAgICAgICAgc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250KTtmb250LXNpemU6MTNweDtjb2xvcjojMzM0MTU1O3dpZHRoOjEwMCVcIiAvPlxuICAgICAgICA8aW1nIGlkPVwiY2ktcGhvdG8tcHJldmlld1wiIGFsdD1cIlByZXZpZXdcIlxuICAgICAgICAgIHN0eWxlPVwiZGlzcGxheTpub25lO21hcmdpbi10b3A6MTBweDttYXgtd2lkdGg6MTAwJTttYXgtaGVpZ2h0OjE0MHB4O2JvcmRlci1yYWRpdXM6MTBweDtib3JkZXI6MXB4IHNvbGlkICNlMmU4ZjA7b2JqZWN0LWZpdDpjb3ZlclwiIC8+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6MTBweDtqdXN0aWZ5LWNvbnRlbnQ6ZmxleC1lbmRcIj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgaWQ9XCJjaGVja2luLWNhbmNlbFwiIGNsYXNzPVwicGl4ZWwtYnRuXCI+Q2FuY2VsPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIGNsYXNzPVwicGl4ZWwtYnRuIGFjY2VudFwiPlNhdmUgQ2hlY2stSW4g4pyTPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Zvcm0+XG4gIDwvZGl2PlxuPC9kaXY+XG5cbjwhLS0gREVUQUlMIE1PREFMIC0tPlxuPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgaWQ9XCJkZXRhaWwtbW9kYWxcIiBzdHlsZT1cImRpc3BsYXk6bm9uZTtwb3NpdGlvbjpmaXhlZDtpbnNldDowO2JhY2tncm91bmQ6cmdiYSgxNSwyMyw0MiwwLjQ1KTtiYWNrZHJvcC1maWx0ZXI6Ymx1cig0cHgpO3otaW5kZXg6OTAwMDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgPGRpdiBzdHlsZT1cImJhY2tncm91bmQ6I2ZmZmZmZjtib3JkZXItcmFkaXVzOjIwcHg7Ym9yZGVyOjFweCBzb2xpZCAjZTJlOGYwO2JveC1zaGFkb3c6MCAyMHB4IDYwcHggLTEwcHggcmdiYSgwLDAsMCwwLjIpO3BhZGRpbmc6MjhweDt3aWR0aDo0MDBweDttYXgtd2lkdGg6OTV2dztmb250LWZhbWlseTp2YXIoLS1mb250KVwiPlxuICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MjBweDtmb250LXdlaWdodDo4MDA7Y29sb3I6IzFlMjkzYjttYXJnaW4tYm90dG9tOjNweDtsZXR0ZXItc3BhY2luZzotMC40cHhcIiBpZD1cIm1vZGFsLWNpdHlcIj5DaXR5IE5hbWU8L2Rpdj5cbiAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzY0NzQ4YjttYXJnaW4tYm90dG9tOjE2cHg7Zm9udC13ZWlnaHQ6NTAwXCIgaWQ9XCJtb2RhbC1kYXRlXCI+RGF0ZTwvZGl2PlxuICAgIDxpbWcgaWQ9XCJtb2RhbC1waG90b1wiIGFsdD1cIk1lbW9yeSBwaG90b1wiXG4gICAgICBzdHlsZT1cImRpc3BsYXk6bm9uZTt3aWR0aDoxMDAlO21heC1oZWlnaHQ6MTgwcHg7b2JqZWN0LWZpdDpjb3ZlcjttYXJnaW4tYm90dG9tOjE0cHg7Ym9yZGVyLXJhZGl1czoxMnB4O2JvcmRlcjoxcHggc29saWQgI2UyZThmMFwiIC8+XG4gICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxNHB4O2NvbG9yOiMzMzQxNTU7bGluZS1oZWlnaHQ6MS43NTttYXJnaW4tYm90dG9tOjEycHg7bWluLWhlaWdodDoyNHB4XCIgaWQ9XCJtb2RhbC1ub3RlXCI+PC9kaXY+XG4gICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4O2NvbG9yOiM5NGEzYjg7bWFyZ2luLWJvdHRvbToyMHB4O2ZvbnQtZmFtaWx5OnZhcigtLWZvbnQtbW9ubyk7Zm9udC13ZWlnaHQ6NTAwXCIgaWQ9XCJtb2RhbC1jb29yZHNcIj48L2Rpdj5cbiAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDoxMHB4XCI+XG4gICAgICA8YnV0dG9uIGlkPVwiZGV0YWlsLWRlbGV0ZVwiIGNsYXNzPVwicGl4ZWwtYnRuIGRhbmdlclwiIHN0eWxlPVwiZmxleDoxO3RleHQtYWxpZ246Y2VudGVyXCI+8J+XkSBEZWxldGU8L2J1dHRvbj5cbiAgICAgIDxidXR0b24gaWQ9XCJkZXRhaWwtY2xvc2VcIiBjbGFzcz1cInBpeGVsLWJ0blwiIHN0eWxlPVwiZmxleDoyO3RleHQtYWxpZ246Y2VudGVyXCI+Q2xvc2U8L2J1dHRvbj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L2Rpdj5cbmA7XG5cbi8vIFdpcmUgdXAgcmVwbGF5IGJ1dHRvblxuZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcGxheS1pbnRyby1idG4nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gIHJlc2V0SW50cm8oKTtcbiAgbGF1bmNoSW50cm8oKCkgPT4geyAvKiBhbHJlYWR5IG9uIGRhc2hib2FyZCwgbm90aGluZyB0byBkbyAqLyB9KTtcbn0pO1xuXG4vLyBTaG93IGludHJvIG9yIGdvIHN0cmFpZ2h0IHRvIGRhc2hib2FyZFxuaWYgKHNob3VsZFNob3dJbnRybygpKSB7XG4gIGxhdW5jaEludHJvKCgpID0+IGluaXRBcHAoKSk7XG59IGVsc2Uge1xuICBpbml0QXBwKCk7XG59XG4iXSwiZmlsZSI6Ii9ob21lL3J1bm5lci93b3Jrc3BhY2UvYXJ0aWZhY3RzL2Zvb3RwcmludC1kZXgvc3JjL21haW4udHN4In0=