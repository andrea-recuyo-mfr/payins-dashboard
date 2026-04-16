import React from 'react';

const NAV = [
  { label: 'Overview', type: 'item' },
  { label: 'Payments', type: 'group' },
  { label: 'Payins',   type: 'child', active: true },
  { label: 'Payouts',  type: 'child' },
  { label: 'Items',    type: 'child' },
  { label: 'Platform Account', type: 'item' },
  { label: 'Customers',        type: 'item' },
  { label: 'Developer Tools',  type: 'item' },
  { label: 'Settings',         type: 'item' },
];

export function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main navigation">
      <div className="sidebar__logo" aria-label="Payins dashboard">Payins</div>
      {NAV.map((item, i) => {
        if (item.type === 'group') {
          return <div key={i} className="sidebar__group">{item.label}</div>;
        }
        if (item.type === 'child') {
          return (
            <a
              key={i}
              href="#"
              className={`sidebar__child${item.active ? ' sidebar__child--active' : ''}`}
              aria-current={item.active ? 'page' : undefined}
              onClick={(e) => e.preventDefault()}
            >
              {item.label}
            </a>
          );
        }
        return (
          <a
            key={i}
            href="#"
            className="sidebar__item"
            onClick={(e) => e.preventDefault()}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
