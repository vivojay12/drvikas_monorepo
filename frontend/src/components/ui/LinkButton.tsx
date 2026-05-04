import { Link } from 'react-router-dom';
import { Icon } from './Icon';
interface Props { to: string; children: any; variant?: 'primary' | 'secondary' | 'outline'; external?: boolean; }
export function LinkButton({ to, children, variant = 'primary', external = false }: Props) {
  const className = `btn btn-${variant}`;
  if (external) return <a className={className} href={to} target="_blank" rel="noreferrer">{children}<Icon name="external" /></a>;
  return <Link className={className} to={to}>{children}<Icon name="arrow" /></Link>;
}
