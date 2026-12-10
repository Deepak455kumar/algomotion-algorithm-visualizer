import React from 'react';
import { BarChart2, Clock, HardDrive } from 'lucide-react';

export function ComplexityPanel({ algorithm }) {
  const { complexity } = algorithm;

  return (
    <section
      className="glass-card complexity-card"
      aria-label={`Algorithm complexity for ${algorithm.name}`}
      data-testid="complexity-panel"
    >
      <div className="panel-heading-row">
        <span className="panel-icon-badge orange" aria-hidden="true">
          <BarChart2 size={18} />
        </span>
        <h2 className="panel-heading">Algorithm Complexity</h2>
      </div>

      <div className="complexity-content-grid">
        {/* Summary Big-O Cards */}
        <div className="complexity-summary-stack">
          <div className="complexity-badge-card lavender">
            <Clock size={22} className="complexity-badge-icon" aria-hidden="true" />
            <div>
              <span className="complexity-badge-label">Time Complexity</span>
              <strong
                className="complexity-badge-value purple-text"
                data-testid="summary-time-complexity"
              >
                {complexity.summaryTime}
              </strong>
            </div>
          </div>

          <div className="complexity-badge-card mint">
            <HardDrive size={22} className="complexity-badge-icon" aria-hidden="true" />
            <div>
              <span className="complexity-badge-label">Auxiliary Space</span>
              <strong
                className="complexity-badge-value green-text"
                data-testid="space-complexity"
              >
                {complexity.space}
              </strong>
            </div>
          </div>
        </div>

        {/* Best / Average / Worst Case Breakdown Table */}
        <div className="complexity-table-wrap">
          <table className="complexity-table">
            <thead>
              <tr>
                <th scope="col">Case</th>
                <th scope="col" className="align-right">
                  Time Complexity
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>{complexity.bestLabel}</strong>{' '}
                  <span className="case-note">({complexity.bestNote})</span>
                </td>
                <td className="align-right mono-complexity" data-testid="best-case-complexity">
                  {complexity.best}
                </td>
              </tr>
              <tr className="highlighted-case-row">
                <td>
                  <strong>{complexity.averageLabel}</strong>{' '}
                  <span className="case-note">({complexity.averageNote})</span>
                </td>
                <td className="align-right mono-complexity" data-testid="average-case-complexity">
                  {complexity.average}
                </td>
              </tr>
              <tr>
                <td>
                  <strong>{complexity.worstLabel}</strong>{' '}
                  <span className="case-note">({complexity.worstNote})</span>
                </td>
                <td className="align-right mono-complexity" data-testid="worst-case-complexity">
                  {complexity.worst}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
