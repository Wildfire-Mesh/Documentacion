import type {ReactNode} from 'react';

type IconProps = {
  className?: string;
};

/**
 * Familia de íconos de la portada: trazo 1.75, extremos redondeados,
 * 24x24 y currentColor. Todos los íconos comparten geometría y grosor.
 */

export function IconComunidad({className}: IconProps): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <circle cx="5" cy="12" r="2.4" />
      <circle cx="12" cy="6" r="2.4" />
      <circle cx="19" cy="12" r="2.4" />
      <path d="M6.6 10.8 10.4 7.6M13.6 7.6l3.8 3.2M7.4 12h9.2" />
    </svg>
  );
}

export function IconTecnologia({className}: IconProps): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <path d="M12 20V9" />
      <path d="M8.5 9.5a4.9 4.9 0 0 1 0 7" />
      <path d="M5.5 6.5a9.4 9.4 0 0 1 0 13" />
      <circle cx="12" cy="4.5" r="1.6" />
    </svg>
  );
}

export function IconTerritorio({className}: IconProps): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <path d="M3 19h18" />
      <path d="m3 19 6-11 4 6 3-4.5L21 19" />
    </svg>
  );
}

export function IconPrevencion({className}: IconProps): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <path d="M12 3.2 19 6v5.1c0 4.4-2.9 8.1-7 9.7-4.1-1.6-7-5.3-7-9.7V6l7-2.8Z" />
      <path d="m9 12 2.2 2.2L15.4 10" />
    </svg>
  );
}

export function IconDocumento({className}: IconProps): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 16h6" />
    </svg>
  );
}
