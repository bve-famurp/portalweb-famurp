import React from 'react';
import { BookOpen, Check, Copy, ExternalLink } from 'lucide-react';
import type { LibroRecurso } from '../types/cycleResources.types';

interface BookResourceCardProps {
  libro: LibroRecurso;
  index: number;
  isSignaturaCopied: boolean;
  onCopySignatura: (libroId: string, signatura: string) => void;
}

export const BookResourceCard: React.FC<BookResourceCardProps> = ({
  libro,
  index,
  isSignaturaCopied,
  onCopySignatura,
}) => {
  const hasElectronico = Boolean(libro.electronicoUrl);
  const hasBiblioteca = Boolean(libro.bibliotecaUrl);
  const hasSignatura = Boolean(libro.signatura);
  const hasActions = hasElectronico || hasBiblioteca;

  return (
    <article className="group rounded-xl bg-white p-4 sm:p-5 border border-[#0F172A]/15 transition-all duration-150 hover:border-[#0F172A] hover:-translate-x-px hover:-translate-y-px hover:shadow-urp-brutal">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0 text-left">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {hasElectronico && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#008744]/10 border border-transparent group-hover:border-[#008744]/30 text-[#008744] font-sans text-[11px] font-bold uppercase tracking-wider transition-colors">
                Acceso Electrónico
              </span>
            )}
            {(hasBiblioteca || hasSignatura) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-transparent group-hover:border-[#0F172A]/25 text-[#0F172A] font-sans text-[11px] font-bold uppercase tracking-wider transition-colors">
                Ejemplar Físico
              </span>
            )}
            <span className="font-sans text-xs font-bold text-[#0F172A]/45">
              #{index + 1}
            </span>
          </div>

          <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-[#0F172A]">
            {libro.cita}
          </p>

          {hasSignatura && libro.signatura && (
            <div className="inline-flex flex-wrap items-center gap-2 mt-2.5 px-2.5 py-1 rounded-lg bg-white border border-[#0F172A]/20 text-[#0F172A] font-sans text-xs">
              <span className="font-semibold text-[#0F172A]/65">Signatura:</span>
              <code className="font-mono font-bold text-[#0F172A] tracking-tight">
                {libro.signatura}
              </code>
              <button
                type="button"
                onClick={() => onCopySignatura(libro.id, libro.signatura!)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-white font-sans text-[11px] font-bold transition-colors cursor-pointer ${
                  isSignaturaCopied
                    ? 'bg-[#008744]'
                    : 'bg-[#0F172A] hover:bg-[#008744]'
                }`}
              >
                {isSignaturaCopied ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {hasActions && (
          <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0 pt-0.5">
            {hasElectronico && libro.electronicoUrl && (
              <a
                href={libro.electronicoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir en electrónico"
                aria-label="Abrir en electrónico"
                className="tactile-btn-green inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#00A859] hover:bg-[#008744] text-white border-2 border-transparent group-hover:border-[#0F172A]"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}
            {hasBiblioteca && libro.bibliotecaUrl && (
              <a
                href={libro.bibliotecaUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Ver en biblioteca (OPAC)"
                aria-label="Ver en biblioteca (OPAC)"
                className="tactile-btn inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border-2 border-transparent group-hover:border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
