import { Link } from 'react-router-dom';

function Button({ children, disabled, to, type, onClick }) {
  const base =
    'inline-block text-sm rounded-full bg-yellow-400 font-semibold uppercase tracking-wide text-stone-800 transition-colors hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-1 active:bg-slate-400 disabled:cursor-not-allowed';

  const style = {
    primary: base + ' px-4 py-3 md:px-6 md:py-4',
    small: base + ' px-3 py-2 md:px-5 md:py-2.5 text-xs',
    round: base + ' px-2.5 py-1 md:px-3.5 md:py-2 text-xs',
    secondary:
      'inline-block rounded-full font-semibold uppercase tracking-wide border-2 border-stone-300 text-stone-300 transition-colors hover:text-stone-800 hover:bg-stone-300 focus:bg-stone-300 focus:outline-none focus:ring focus:ring-stone-300 focus:ring-offset-1 focus:text-stone-800 active:bg-slate-400 disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5',
  };

  if (to)
    return (
      <Link to={to} className={style[type]}>
        Order pizzas
      </Link>
    );
  if (onClick)
    return (
      <button className={style[type]} disabled={disabled} onClick={onClick}>
        {children}
      </button>
    );
  return (
    <button className={style[type]} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
