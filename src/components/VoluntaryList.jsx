import React from "react";
import { useTranslation } from "../context/LanguageContext";
import { formatPeriod } from "../utils/formatPeriod";

export function VoluntaryList({ items = [] }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-16">
      {items.map((item) => (
        <article 
          key={item.id} 
          className="bg-panel p-8 md:p-12 border rule-box shadow-sm relative rotate-1 hover:rotate-0 transition-transform duration-500"
        >
          {/* Pinned to the page, like every card on the site (designer-layer.css). */}
          <span className="taste-tape" aria-hidden="true" />
          
          <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-2">
            <h2 className="text-2xl font-bold text-text">{item.title}</h2>
            <span className="doodle-text text-xl text-primary">{formatPeriod(item.year, t)}</span>
          </div>
          
          <h3 className="text-sm font-bold uppercase tracking-caps text-dim mb-6">{item.org}</h3>
          
          {item.desc && (
            <p className="text-lg text-text leading-relaxed">
              {item.desc}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}