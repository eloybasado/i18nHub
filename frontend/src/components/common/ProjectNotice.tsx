import { Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProjectNotice() {
  return (
    <aside aria-label="Aviso sobre el proyecto" className="bg-zinc-900 text-zinc-300">
      <div className="mx-auto flex w-full max-w-7xl items-start gap-2.5 px-4 py-2.5 text-sm md:items-center md:px-6">
        <Info size={16} className="mt-0.5 shrink-0 text-zinc-400 md:mt-0" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-white">i18nHub fue mi Trabajo Fin de Máster.</strong> El servicio ya no
          está disponible y esta web se conserva como portfolio.{' '}
          <Link to="/legal-notice" className="whitespace-nowrap underline underline-offset-2 hover:text-white">
            Más información
          </Link>
        </p>
      </div>
    </aside>
  );
}
