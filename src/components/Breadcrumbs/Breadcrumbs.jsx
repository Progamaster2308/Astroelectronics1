import React from 'react';
import './Breadcrumbs.css';

/**
 * Breadcrumbs Cyberpunk
 * - Items estructurados como botones oscuros con iluminación reactiva.
 * - Recibe: items: [{ label: string, onClick?: function }]
 */
export default function Breadcrumbs({ items = [] }) {
  return (
    <div className="breadcrumbs" aria-label="Migas de pan">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const key = `${item.label}-${index}`;

        return (
          <React.Fragment key={key}>
            {index !== 0 && <span className="breadcrumbs__separator">❯</span>}

            {isLast || !item?.onClick ? (
              <span className="breadcrumbs__current" aria-current="page">
                {item?.label ?? ''}
              </span>
            ) : (
              <button 
                type="button"
                className="breadcrumbs__link" 
                onClick={item.onClick}
                style={{ cursor: 'pointer', borderStyle: 'solid' }}
              >
                {item?.label ?? ''}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}