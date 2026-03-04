export interface IEvent {
  name: string;
  time: string;
}

export interface IEventDetails {
  day: string;
  date: string;
  month: string;
  year: string;
  events: IEvent[];
}
