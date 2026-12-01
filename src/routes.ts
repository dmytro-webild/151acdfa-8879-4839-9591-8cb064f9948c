export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/products/ventilated-seat-cover', label: 'Ventilated Seat Cover', pageFile: 'VentilatedSeatCoverPage' },
];
