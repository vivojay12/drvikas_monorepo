interface IconProps { name: 'phone' | 'mail' | 'map' | 'shield' | 'calendar' | 'arrow' | 'check' | 'external' | 'menu'; }
export function Icon({ name }: IconProps) {
  const paths = {
    phone: 'M7 4h4l2 5-3 2c2 4 5 7 9 9l2-3 5 2v4c0 1-1 2-2 2C12 25 3 16 3 6c0-1 1-2 2-2h2Z',
    mail: 'M4 6h24v18H4V6Zm2 2 10 8 10-8M6 22h20V10l-10 8L6 10v12Z',
    map: 'M16 3c6 0 10 4 10 9 0 7-10 17-10 17S6 19 6 12c0-5 4-9 10-9Zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    shield: 'M16 3 27 7v8c0 7-5 12-11 14C10 27 5 22 5 15V7l11-4Z',
    calendar: 'M7 5h18v22H7V5Zm4-2v5m10-5v5M7 12h18',
    arrow: 'M6 16h18m-7-7 7 7-7 7',
    check: 'm5 17 6 6L27 7',
    external: 'M12 6H6v20h20v-6M18 6h8v8M16 16 26 6',
    menu: 'M5 9h22M5 16h22M5 23h22'
  };
  return <svg aria-hidden="true" className="icon" viewBox="0 0 32 32"><path d={paths[name]} /></svg>;
}
