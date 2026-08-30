import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "react-feather";
import "./css/BreadCrumb.css";

export default function BreadCrumb({ items = [] }) {
  if (!items || items.length === 0) return null;

  return (
    <nav className="stp-breadcrumb-nav" aria-label="Breadcrumb">
      <div className="breadcrumb-container">
        <Link to="/" className="breadcrumb-item home-link">
          <Home size={14} />
          <span>Beranda</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight size={13} className="breadcrumb-separator" />
              {isLast || !item.path ? (
                <span className="breadcrumb-item active" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="breadcrumb-item">
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}