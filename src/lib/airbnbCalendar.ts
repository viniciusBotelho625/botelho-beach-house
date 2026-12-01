export interface Booking {
  start: string;
  end: string;
  summary?: string;
}

export async function getAirbnbCalendar(): Promise<Booking[]> {
  const res = await fetch("/api/airbnb-calendar");

  if (!res.ok) {
    throw new Error(`Erro ${res.status} ao buscar calendário`);
  }

  const data = await res.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.filter(
    (booking: any) =>
      /^\d{4}-\d{2}-\d{2}$/.test(booking.start) &&
      /^\d{4}-\d{2}-\d{2}$/.test(booking.end),
  );
}
