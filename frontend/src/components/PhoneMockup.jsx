// ==================================================
// src/components/PhoneMockup.jsx
// ==================================================
import React from 'react';
import { Play } from 'lucide-react';

const PhoneMockup = () => {
  return (
    <div className="phone-mockup-container">
      <div className="phone-mockup">
        <div className="phone-screen">
          {/* Status Bar */}
          <div className="phone-status-bar">
            <span>9:41</span>
            <div className="phone-battery">
              <span>•••</span>
              <div style={{ 
                width: '20px', 
                height: '10px', 
                border: '1px solid #000', 
                borderRadius: '2px', 
                position: 'relative' 
              }}>
                <div style={{ 
                  width: '14px', 
                  height: '6px', 
                  backgroundColor: '#000', 
                  borderRadius: '1px', 
                  margin: '1px' 
                }}></div>
              </div>
            </div>
          </div>

          {/* App Content */}
          <div className="phone-content">
            <div className="phone-header">
              <h2 className="phone-title">Inbox</h2>
              <div className="phone-actions">
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  border: '2px solid #0052cc', 
                  borderRadius: '50%' 
                }}></div>
                <span>•••</span>
              </div>
            </div>

            {/* Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="phone-card featured">
                <div className="phone-card-tags">
                  <div className="phone-tag" style={{ backgroundColor: '#e74c3c' }}></div>
                  <div className="phone-tag" style={{ backgroundColor: '#f39c12' }}></div>
                  <div className="phone-tag" style={{ backgroundColor: '#3498db' }}></div>
                </div>
                <div className="phone-card-text">Your stay in Austin</div>
              </div>

              <div className="phone-card">
                <div className="phone-card-tags">
                  <div className="phone-tag" style={{ backgroundColor: '#3498db' }}></div>
                  <div className="phone-tag" style={{ backgroundColor: '#f39c12' }}></div>
                </div>
                <div className="phone-card-text">Prepare analysis of recent campaigns</div>
              </div>

              <div className="phone-card">
                <div className="phone-card-tags">
                  <div className="phone-tag" style={{ backgroundColor: '#27ae60' }}></div>
                  <div className="phone-tag" style={{ backgroundColor: '#f39c12' }}></div>
                </div>
                <div className="phone-card-text">Marketing presentation got moved up to Friday</div>
              </div>

              <div className="phone-card featured">
                <div className="phone-card-tags">
                  <div className="phone-tag" style={{ backgroundColor: '#3498db' }}></div>
                </div>
                <div className="phone-card-text">Project poster</div>
                <div style={{ fontSize: '10px', color: '#5e6c84', marginTop: '4px' }}>
                  This page includes the 15 initial list for demo in keynote. My associated cards.
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginTop: '8px',
                  fontSize: '10px',
                  color: '#5e6c84'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '12px', height: '12px', backgroundColor: '#dfe1e6', borderRadius: '2px' }}></div>
                    <span>Confluence</span>
                  </div>
                  <span>Full screen view</span>
                </div>
              </div>

              <div className="phone-video-card">
                <Play size={32} color="white" />
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="phone-bottom-nav">
            <div className="phone-nav-items">
              <div className="phone-nav-item">
                <div className="phone-nav-icon"></div>
                <span className="phone-nav-label">Boards</span>
              </div>
              <div className="phone-nav-item">
                <div className="phone-nav-icon active"></div>
                <span className="phone-nav-label active">Inbox</span>
              </div>
              <div className="phone-nav-item">
                <div className="phone-nav-icon"></div>
                <span className="phone-nav-label">Search</span>
              </div>
              <div className="phone-nav-item">
                <div className="phone-nav-icon"></div>
                <span className="phone-nav-label">Notifications</span>
              </div>
              <div className="phone-nav-item">
                <div className="phone-nav-icon"></div>
                <span className="phone-nav-label">Account</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* App Icons */}
      <div className="app-icons">
        <div className="app-icon" style={{ background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)' }}>
          M
        </div>
        <div className="app-icon" style={{ background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)' }}>
          S
        </div>
        <div className="app-icon" style={{ background: 'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)' }}>
          T
        </div>
        <div className="app-icon" style={{ background: 'linear-gradient(45deg, #43e97b 0%, #38f9d7 100%)' }}>
          G
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;