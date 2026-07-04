import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PageHeader({ title, subtitle, back = false }) {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 px-4 pt-6 pb-4">
      <div className="max-w-2xl mx-auto">
        {back && (
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-stone-500 hover:text-stone-700 text-sm mb-2">
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>
        )}
        <h1 className="text-2xl font-bold text-stone-800 font-heading">{title}</h1>
        {subtitle && <p className="text-sm text-stone-500 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}